import React, { useState, useMemo } from 'react';
import { InstaloaderConfig, Target, DownloadOptions, ProfileOptions, FilterOptions, LoginOptions, PathOptions, AdvancedOptions } from './types';
import Header from './components/Header';
import TargetSection from './components/TargetSection';
import DownloadOptionsSection from './components/DownloadOptionsSection';
import ProfileOptionsSection from './components/ProfileOptionsSection';
import FilterSection from './components/FilterSection';
import LoginSection from './components/LoginSection';
import PathSection from './components/PathSection';
import AdvancedSection from './components/AdvancedSection';
import CommandPreview from './components/CommandPreview';
import Sidebar from './components/Sidebar';

const defaultConfig: InstaloaderConfig = {
  targets: [],
  download: {
    noPictures: false,
    noVideos: false,
    noVideoThumbnails: false,
    geotags: false,
    comments: false,
    noCaptions: false,
    noMetadataJson: false,
    noCompressJson: false,
    slide: '',
    postMetadataTxt: '',
    storyitemMetadataTxt: '',
  },
  profile: {
    noPosts: false,
    noProfilePic: false,
    stories: false,
    highlights: false,
    tagged: false,
    reels: false,
    igtv: false,
  },
  filter: {
    postFilter: '',
    storyitemFilter: '',
    count: '',
    fastUpdate: false,
    latestStamps: false,
    latestStampsFile: '',
  },
  login: {
    login: '',
    password: '',
    loadCookies: '',
    cookiefile: '',
    sessionfile: '',
  },
  paths: {
    dirnamePattern: '',
    filenamePattern: '',
    titlePattern: '',
    sanitizePaths: false,
  },
  advanced: {
    resumePrefix: '',
    noResume: false,
    userAgent: '',
    maxConnectionAttempts: '',
    requestTimeout: '',
    abortOn: '',
    noIphone: false,
    quiet: false,
  },
};

function App() {
  const [config, setConfig] = useState<InstaloaderConfig>(defaultConfig);
  const [activeSection, setActiveSection] = useState('targets');
  const [showCommand, setShowCommand] = useState(false);

  const updateTargets = (targets: Target[]) => setConfig(prev => ({ ...prev, targets }));
  const updateDownload = (download: DownloadOptions) => setConfig(prev => ({ ...prev, download }));
  const updateProfile = (profile: ProfileOptions) => setConfig(prev => ({ ...prev, profile }));
  const updateFilter = (filter: FilterOptions) => setConfig(prev => ({ ...prev, filter }));
  const updateLogin = (login: LoginOptions) => setConfig(prev => ({ ...prev, login }));
  const updatePaths = (paths: PathOptions) => setConfig(prev => ({ ...prev, paths }));
  const updateAdvanced = (advanced: AdvancedOptions) => setConfig(prev => ({ ...prev, advanced }));

  const generatedCommand = useMemo(() => {
    let cmd = 'instaloader';
    const args: string[] = [];

    // Download options
    if (config.download.noPictures) args.push('--no-pictures');
    if (config.download.noVideos) args.push('--no-videos');
    if (config.download.noVideoThumbnails) args.push('--no-video-thumbnails');
    if (config.download.geotags) args.push('--geotags');
    if (config.download.comments) args.push('--comments');
    if (config.download.noCaptions) args.push('--no-captions');
    if (config.download.noMetadataJson) args.push('--no-metadata-json');
    if (config.download.noCompressJson) args.push('--no-compress-json');
    if (config.download.slide) args.push(`--slide ${config.download.slide}`);
    if (config.download.postMetadataTxt) args.push(`--post-metadata-txt="${config.download.postMetadataTxt}"`);
    if (config.download.storyitemMetadataTxt) args.push(`--storyitem-metadata-txt="${config.download.storyitemMetadataTxt}"`);

    // Profile options
    if (config.profile.noPosts) args.push('--no-posts');
    if (config.profile.noProfilePic) args.push('--no-profile-pic');
    if (config.profile.stories) args.push('--stories');
    if (config.profile.highlights) args.push('--highlights');
    if (config.profile.tagged) args.push('--tagged');
    if (config.profile.reels) args.push('--reels');
    if (config.profile.igtv) args.push('--igtv');

    // Filter options
    if (config.filter.postFilter) args.push(`--post-filter="${config.filter.postFilter}"`);
    if (config.filter.storyitemFilter) args.push(`--storyitem-filter="${config.filter.storyitemFilter}"`);
    if (config.filter.count) args.push(`--count ${config.filter.count}`);
    if (config.filter.fastUpdate) args.push('--fast-update');
    if (config.filter.latestStamps) {
      if (config.filter.latestStampsFile) {
        args.push(`--latest-stamps=${config.filter.latestStampsFile}`);
      } else {
        args.push('--latest-stamps');
      }
    }

    // Login options
    if (config.login.login) args.push(`--login=${config.login.login}`);
    if (config.login.password) args.push(`--password=${config.login.password}`);
    if (config.login.loadCookies) args.push(`--load-cookies=${config.login.loadCookies}`);
    if (config.login.cookiefile) args.push(`--cookiefile=${config.login.cookiefile}`);
    if (config.login.sessionfile) args.push(`--sessionfile=${config.login.sessionfile}`);

    // Path options
    if (config.paths.dirnamePattern) args.push(`--dirname-pattern=${config.paths.dirnamePattern}`);
    if (config.paths.filenamePattern) args.push(`--filename-pattern=${config.paths.filenamePattern}`);
    if (config.paths.titlePattern) args.push(`--title-pattern=${config.paths.titlePattern}`);
    if (config.paths.sanitizePaths) args.push('--sanitize-paths');

    // Advanced options
    if (config.advanced.resumePrefix) args.push(`--resume-prefix=${config.advanced.resumePrefix}`);
    if (config.advanced.noResume) args.push('--no-resume');
    if (config.advanced.userAgent) args.push(`--user-agent="${config.advanced.userAgent}"`);
    if (config.advanced.maxConnectionAttempts) args.push(`--max-connection-attempts=${config.advanced.maxConnectionAttempts}`);
    if (config.advanced.requestTimeout) args.push(`--request-timeout=${config.advanced.requestTimeout}`);
    if (config.advanced.abortOn) args.push(`--abort-on=${config.advanced.abortOn}`);
    if (config.advanced.noIphone) args.push('--no-iphone');
    if (config.advanced.quiet) args.push('--quiet');

    // Targets
    const targetArgs = config.targets.map(t => {
      switch (t.type) {
        case 'hashtag': return `"#${t.value}"`;
        case 'location': return `"%${t.value}"`;
        case 'stories': return ':stories';
        case 'feed': return ':feed';
        case 'saved': return ':saved';
        case 'followees': return `@${t.value}`;
        case 'post': return `-${t.value}`;
        default: return t.value;
      }
    });

    if (targetArgs.length > 0) {
      const needsSeparator = targetArgs.some(t => t.startsWith('-') && !t.startsWith('--'));
      if (needsSeparator) {
        return `${cmd} ${args.join(' ')} -- ${targetArgs.join(' ')}`.replace(/\s+/g, ' ').trim();
      }
      return `${cmd} ${args.join(' ')} ${targetArgs.join(' ')}`.replace(/\s+/g, ' ').trim();
    }

    return `${cmd} ${args.join(' ')}`.replace(/\s+/g, ' ').trim();
  }, [config]);

  const sections = [
    { id: 'targets', label: 'Targets', icon: '🎯' },
    { id: 'download', label: 'Download', icon: '📥' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'filter', label: 'Filters', icon: '🔍' },
    { id: 'login', label: 'Login', icon: '🔐' },
    { id: 'paths', label: 'Paths', icon: '📁' },
    { id: 'advanced', label: 'Advanced', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-950 to-gray-900 text-white">
      <Header onShowCommand={() => setShowCommand(!showCommand)} command={generatedCommand} />
      
      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto px-4 py-6 gap-6">
        <Sidebar sections={sections} activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 min-w-0">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 shadow-2xl">
            {activeSection === 'targets' && <TargetSection targets={config.targets} onUpdate={updateTargets} />}
            {activeSection === 'download' && <DownloadOptionsSection options={config.download} onUpdate={updateDownload} />}
            {activeSection === 'profile' && <ProfileOptionsSection options={config.profile} onUpdate={updateProfile} />}
            {activeSection === 'filter' && <FilterSection options={config.filter} onUpdate={updateFilter} />}
            {activeSection === 'login' && <LoginSection options={config.login} onUpdate={updateLogin} />}
            {activeSection === 'paths' && <PathSection options={config.paths} onUpdate={updatePaths} />}
            {activeSection === 'advanced' && <AdvancedSection options={config.advanced} onUpdate={updateAdvanced} />}
          </div>
        </main>
      </div>

      {showCommand && (
        <CommandPreview command={generatedCommand} onClose={() => setShowCommand(false)} />
      )}
    </div>
  );
}

export default App;
