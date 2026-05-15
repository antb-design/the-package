export const VIDEO_BASE_URL = '/videos'; // Change to CDN URL when ready

export const STORY = {
  intro: {
    chapter: '1/4', video: 'V2.mp4', overlay: 'video', type: 'narrative',
    next: 'choice_1', progress: 5
  },
  choice_1: {
    chapter: '1/4', video: 'V2.mp4', overlay: 'choice', type: 'choice',
    question: 'Something stirs inside. How do you open it?',
    choices: [
      { text: 'Tear it open',          next: 'scene_rip',     bad: false },
      { text: 'Cut it open carefully', next: 'scene_careful', bad: true  }
    ],
    progress: 15
  },
  scene_rip: {
    chapter: '1/4', video: 'V3.mp4', overlay: 'video', type: 'narrative',
    next: 'scene_egg', progress: 25
  },
  scene_careful: {
    chapter: '1/4', video: 'V4.mp4', overlay: 'video', type: 'bad',
    badTitle: 'Not quite...',
    badBody: 'The box holds only a warning. Perhaps a bolder approach is needed.',
    gameoverVideo: 'V4b.mp4', retryNode: 'choice_1', progress: 15
  },
  scene_egg: {
    chapter: '2/4', video: 'V5.mp4', overlay: 'video', type: 'narrative',
    next: 'choice_2', progress: 35
  },
  choice_2: {
    chapter: '2/4', video: 'V5.mp4', overlay: 'choice', type: 'choice',
    question: 'The egg is alive. What do you do?',
    choices: [
      { text: 'Tap on it gently',    next: 'scene_tap',    bad: false },
      { text: 'Crack it with force', next: 'scene_hammer', bad: true  }
    ],
    progress: 40
  },
  scene_tap: {
    chapter: '2/4', video: 'V7.mp4', overlay: 'video', type: 'narrative',
    next: 'scene_hatchling', progress: 55
  },
  scene_hammer: {
    chapter: '2/4', video: 'V6.mp4', overlay: 'video', type: 'bad',
    badTitle: 'Not quite...',
    badBody: 'The egg needed patience, not force. The magic withdraws.',
    gameoverVideo: 'V6b.mp4', retryNode: 'choice_2', progress: 40
  },
  scene_hatchling: {
    chapter: '3/4', video: 'V8.mp4', overlay: 'video', type: 'narrative',
    next: 'choice_3', progress: 65
  },
  choice_3: {
    chapter: '3/4', video: 'V8.mp4', overlay: 'choice', type: 'choice',
    question: 'The dragon watches you. What do you do?',
    choices: [
      { text: 'Offer it something to eat', next: 'scene_feed',   bad: false },
      { text: 'Reach out to stroke it',    next: 'scene_stroke', bad: true  }
    ],
    progress: 70
  },
  scene_feed: {
    chapter: '3/4', video: 'V9.mp4', overlay: 'video', type: 'narrative',
    next: 'scene_win', progress: 85
  },
  scene_stroke: {
    chapter: '3/4', video: 'V10.mp4', overlay: 'video', type: 'bad',
    badTitle: 'Not quite...',
    badBody: 'The dragon is young and fearful. Earn its trust another way.',
    gameoverVideo: 'V10b.mp4', retryNode: 'choice_3', progress: 70
  },
  scene_win: {
    chapter: '4/4', video: 'V11.mp4', overlay: 'video', type: 'win_sequence',
    progress: 95
  }
};
