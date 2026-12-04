// Sync mellem GitHub Project-tavlen (feltet "Status") og status-labels på issues.
// Bruges af .github/workflows/board.yml.

const STATUSES = ['Backlog', 'Todo', 'In progress', 'Feedback', 'Done'];
const toLabel = (status) => `status: ${status.toLowerCase()}`;
const fromLabel = (label) => STATUSES.find((s) => toLabel(s) === label.toLowerCase());
const statusLabels = (labels) => labels.map((l) => (typeof l === 'string' ? l : l.name)).filter((n) => fromLabel(n));

module.exports = async ({ github, context, core }) => {
  const owner = process.env.PROJECT_OWNER;
  const number = Number(process.env.PROJECT_NUMBER);
  if (!number) {
    core.setFailed('Repo-variablen PROJECT_NUMBER mangler.');
    return;
  }
  const repo = context.repo;

  // Find tavlen og dens Status-felt (bruger eller organisation)
  let project;
  for (const kind of ['user', 'organization']) {
    try {
      const res = await github.graphql(
        `query($owner:String!,$number:Int!){ ${kind}(login:$owner){ projectV2(number:$number){
           id field(name:"Status"){ ... on ProjectV2SingleSelectField { id options { id name } } } } } }`,
        { owner, number }
      );
      project = res[kind] && res[kind].projectV2;
      if (project) break;
    } catch (e) {
      core.debug(`${kind}: ${e.message}`);
    }
  }
  if (!project) {
    core.setFailed(`Fandt ikke tavle nr. ${number} hos ${owner}. Tjek PROJECT_NUMBER og PROJECT_TOKEN.`);
    return;
  }
  if (!project.field) {
    core.setFailed('Tavlen har intet single select-felt med navnet "Status".');
    return;
  }
  const options = Object.fromEntries(project.field.options.map((o) => [o.name.toLowerCase(), o.id]));
  const missing = STATUSES.filter((s) => !options[s.toLowerCase()]);
  if (missing.length) core.warning(`Status-feltet mangler kolonnerne: ${missing.join(', ')}`);

  const addItem = async (contentId) =>
    (await github.graphql(
      `mutation($p:ID!,$c:ID!){ addProjectV2ItemById(input:{projectId:$p, contentId:$c}){ item { id } } }`,
      { p: project.id, c: contentId }
    )).addProjectV2ItemById.item.id;

  const setStatus = async (itemId, status) => {
    const optionId = options[status.toLowerCase()];
    if (!optionId) return;
    await github.graphql(
      `mutation($p:ID!,$i:ID!,$f:ID!,$o:String!){ updateProjectV2ItemFieldValue(input:{
         projectId:$p, itemId:$i, fieldId:$f, value:{ singleSelectOptionId:$o } }){ projectV2Item { id } } }`,
      { p: project.id, i: itemId, f: project.field.id, o: optionId }
    );
  };

  const setLabel = async (issueNumber, current, status) => {
    const wanted = toLabel(status);
    for (const l of current) {
      if (l !== wanted) {
        await github.rest.issues.removeLabel({ ...repo, issue_number: issueNumber, name: l }).catch(() => {});
      }
    }
    if (!current.includes(wanted)) {
      await github.rest.issues.addLabels({ ...repo, issue_number: issueNumber, labels: [wanted] });
    }
  };

  const setOpenState = async (issueNumber, state, status) => {
    const want = status === 'Done' ? 'closed' : 'open';
    if (state.toLowerCase() !== want) {
      await github.rest.issues.update({ ...repo, issue_number: issueNumber, state: want });
    }
  };

  // Hændelse på et issue: label -> tavle
  if (context.eventName === 'issues') {
    const issue = context.payload.issue;
    if (issue.pull_request) return;
    const labels = statusLabels(issue.labels || []);
    let status;
    if (context.payload.action === 'labeled') {
      status = fromLabel(context.payload.label.name);
    } else {
      status = labels.length ? fromLabel(labels[labels.length - 1]) : 'Backlog';
    }
    const itemId = await addItem(issue.node_id);
    await setStatus(itemId, status);
    await setLabel(issue.number, labels, status);
    await setOpenState(issue.number, issue.state, status);
    core.info(`#${issue.number} -> ${status}`);
    return;
  }

  // Sync (schedule / workflow_dispatch): tavle -> labels
  let cursor = null;
  let synced = 0;
  do {
    const res = await github.graphql(
      `query($p:ID!,$c:String){ node(id:$p){ ... on ProjectV2 { items(first:100, after:$c){
         pageInfo { hasNextPage endCursor }
         nodes { id
           fieldValueByName(name:"Status"){ ... on ProjectV2ItemFieldSingleSelectValue { name } }
           content { ... on Issue { number state repository { nameWithOwner } labels(first:50){ nodes { name } } } } } } } } }`,
      { p: project.id, c: cursor }
    );
    const items = res.node.items;
    for (const item of items.nodes) {
      const c = item.content;
      if (!c || !c.repository || c.repository.nameWithOwner !== `${repo.owner}/${repo.repo}`) continue;
      const labels = statusLabels(c.labels.nodes);
      let status = item.fieldValueByName && item.fieldValueByName.name;
      status = status && STATUSES.find((s) => s.toLowerCase() === status.toLowerCase());
      if (!status) {
        // Kort uden kolonne: brug label, ellers Backlog
        status = labels.length ? fromLabel(labels[0]) : 'Backlog';
        await setStatus(item.id, status);
      }
      if (labels.length !== 1 || labels[0] !== toLabel(status)) {
        await setLabel(c.number, labels, status);
        synced++;
      }
      await setOpenState(c.number, c.state, status);
    }
    cursor = items.pageInfo.hasNextPage ? items.pageInfo.endCursor : null;
  } while (cursor);

  // Åbne issues, der endnu ikke er på tavlen
  const open = await github.paginate(github.rest.issues.listForRepo, { ...repo, state: 'open', per_page: 100 });
  for (const issue of open) {
    if (issue.pull_request) continue;
    const labels = statusLabels(issue.labels);
    const status = labels.length ? fromLabel(labels[0]) : 'Backlog';
    const itemId = await addItem(issue.node_id); // gør intet, hvis kortet allerede er på tavlen
    if (!labels.length) {
      await setStatus(itemId, status);
      await setLabel(issue.number, labels, status);
    }
  }
  core.info(`Sync færdig. ${synced} labels opdateret.`);
};
