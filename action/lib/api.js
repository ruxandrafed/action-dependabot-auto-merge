export async function approve (octokit, repo, { number }) {
  await octokit.rest.pulls.createReview({
    ...repo,
    pull_number: number,
    event: 'APPROVE'
  })
}

export async function merge (octokit, repo, { number }, mergeMethod) {
  await octokit.rest.pulls.merge({
    ...repo,
    pull_number: number,
    merge_method: mergeMethod
  })
}
