Page({
  data: {},
  goInsight() {
    wx.navigateTo({ url: "/pages/insight/insight" });
  },
  goAdvisor() {
    wx.navigateTo({ url: "/pages/advisor/advisor" });
  }
});

