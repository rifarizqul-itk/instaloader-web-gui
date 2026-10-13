export interface Target {
  id: string;
  type: 'profile' | 'hashtag' | 'location' | 'stories' | 'feed' | 'saved' | 'followees' | 'post';
  value: string;
}

export interface DownloadOptions {
  noPictures: boolean;
  noVideos: boolean;
  noVideoThumbnails: boolean;
  geotags: boolean;
  comments: boolean;
  noCaptions: boolean;
  noMetadataJson: boolean;
  noCompressJson: boolean;
  slide: string;
  postMetadataTxt: string;
  storyitemMetadataTxt: string;
}

export interface ProfileOptions {
  noPosts: boolean;
  noProfilePic: boolean;
  stories: boolean;
  highlights: boolean;
  tagged: boolean;
  reels: boolean;
  igtv: boolean;
}

export interface FilterOptions {
  postFilter: string;
  storyitemFilter: string;
  count: string;
  fastUpdate: boolean;
  latestStamps: boolean;
  latestStampsFile: string;
}

export interface LoginOptions {
  login: string;
  password: string;
  loadCookies: string;
  cookiefile: string;
  sessionfile: string;
}

export interface PathOptions {
  dirnamePattern: string;
  filenamePattern: string;
  titlePattern: string;
  sanitizePaths: boolean;
}

export interface AdvancedOptions {
  resumePrefix: string;
  noResume: boolean;
  userAgent: string;
  maxConnectionAttempts: string;
  requestTimeout: string;
  abortOn: string;
  noIphone: boolean;
  quiet: boolean;
}

export interface InstaloaderConfig {
  targets: Target[];
  download: DownloadOptions;
  profile: ProfileOptions;
  filter: FilterOptions;
  login: LoginOptions;
  paths: PathOptions;
  advanced: AdvancedOptions;
}
