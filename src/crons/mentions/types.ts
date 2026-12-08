import type { PaginatingEndpoints } from "@octokit/plugin-paginate-rest";
import type { Argv as MriArgv, Options as MriOptions } from "mri";

import type { Env, Octokit } from "../../types";

/** A notification returned by GitHub's authenticated notifications endpoint. */
export type GitHubMention = PaginatingEndpoints["GET /notifications"]["response"]["data"][number];

export interface ActionContext {
  octokit: Octokit;
  args: MriArgv;
  env: Env;
  mention: GitHubMention;
}

export interface MentionAction {
  /**
   * The command to trigger the action.
   */
  command: string;

  /**
   * The MRI options to parse the command arguments.
   */
  options?: MriOptions;

  /**
   * The action handler.
   */
  handler: (ctx: ActionContext) => void | Promise<void>;
}
