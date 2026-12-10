interface UserscriptPlayerMetadata {
  videoId?: string;
  title?: string;
  author?: string;
  description?: string;
  found?: boolean;
  fromPlayer?: boolean;
}

interface UserscriptHtmlMetadata {
  title?: string;
  channel?: string;
  description?: string;
}

interface UserscriptDomMetadata {
  title?: string;
  channel?: string;
  description?: string;
}

interface UserscriptPickedMetadata {
  source: string;
  title: string;
  channel: string;
  description: string;
}

interface JevYouTubeGuardPolicy {
  isTargetPage(url: string): boolean;
  shouldBlock(result: { category?: string; confidence?: number }): boolean;
  isDebugEnabled(url: string): boolean;
  pickMetadata(
    videoKey: string,
    player: UserscriptPlayerMetadata | null,
    html: UserscriptHtmlMetadata | null,
    dom: UserscriptDomMetadata | null,
    domAllowed: boolean,
  ): UserscriptPickedMetadata | null;
  getCategoryLabel(category?: string): string;
  shouldUseDom(
    player: UserscriptPlayerMetadata | null,
    videoKey: string,
    htmlReady: boolean,
    elapsedMs: number,
    graceMs: number,
  ): boolean;
  parseWatchHtml(html: string, videoKey: string): UserscriptHtmlMetadata | null;
  isCacheEntryUsable(
    cached: unknown,
    now: number,
    ttlMs: number,
    policyVersion: string,
    cacheVersion: number,
  ): boolean;
}

declare global {
  var JevYouTubeGuardPolicy: JevYouTubeGuardPolicy;
}

export {};
