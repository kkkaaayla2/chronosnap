const defaultAvatarUrl = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face'

Component({
  data: {
    userInfo: {
      avatarUrl: defaultAvatarUrl,
      nickName: 'Sarah Park',
      email: 'sarah.p@email.com',
    },
    stats: {
      totalMemories: 127,
      emotionsCaptured: 8,
      daysActive: 45,
    },
    emotions: [
      { name: 'Joy', count: 14, percent: 75 },
      { name: 'Calm', count: 10, percent: 55 },
      { name: 'Love', count: 8, percent: 45 },
    ],
    accountMenus: [
      { label: 'Change Password' },
      { label: 'Email Preferences' },
      { label: 'Linked Accounts' },
    ],
    privacyMenus: [
      { label: 'Privacy Settings' },
      { label: 'Data & Storage' },
    ],
  },
  methods: {
    onMenuTap(e: any) {
      const menu = e.currentTarget.dataset.menu
      wx.showToast({ title: menu, icon: 'none' })
    },
    onTabTap(e: any) {
      const tab = e.currentTarget.dataset.tab
      if (tab === 'profile') return
      wx.showToast({ title: tab, icon: 'none' })
    },
  },
})
