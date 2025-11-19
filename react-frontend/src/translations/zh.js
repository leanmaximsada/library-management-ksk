import { en } from './en';

const clone = (obj) => JSON.parse(JSON.stringify(obj));

export const zh = clone(en);

zh.common = {
  ...zh.common,
  save: '保存',
  cancel: '取消',
  delete: '删除',
  edit: '编辑',
  add: '新增',
  search: '搜索',
  reset: '重置',
  refresh: '刷新',
  close: '关闭',
  back: '返回',
  next: '下一步',
  previous: '上一步',
  actions: '操作',
  status: '状态',
  date: '日期',
  name: '名称',
  email: '邮箱',
  phone: '电话',
  address: '地址',
  yes: '是',
  no: '否',
  loading: '加载中...',
  noData: '暂无数据',
  success: '成功',
  error: '错误',
  warning: '警告',
  info: '信息'
};

zh.nav = {
  ...zh.nav,
  dashboard: '仪表盘',
  catalogue: '书目',
  members: '会员',
  circulation: '流通',
  settings: '设置',
  books: '图书'
};

zh.settings = {
  ...zh.settings,
  title: '设置',
  libraryInfo: '图书馆信息',
  system: '系统设置',
  adminManagement: '管理员管理',
  language: '语言',
  theme: '主题',
  light: '浅色',
  dark: '深色',
  addAdmin: '新增管理员',
  editAdmin: '编辑管理员',
  username: '用户名',
  phoneNumber: '电话号码',
  role: '角色',
  roleAdmin: '管理员',
  roleSuperAdmin: '超级管理员',
  telegramChatId: 'Telegram 聊天 ID',
  telegramChatIdHint: '可选。填写 Telegram 机器人提供的聊天 ID。',
  password: '密码',
  passwordOptional: '留空保持原密码',
  statusActive: '启用',
  statusDisabled: '停用',
  adminCreated: '管理员创建成功',
  adminUpdated: '管理员更新成功',
  adminDeleted: '管理员删除成功',
  noAdmins: '暂无管理员',
  deleteAdminTitle: '删除管理员',
  deleteAdminMessage: '确定删除管理员',
  adminValidationError: '用户名、邮箱和电话号码不能为空',
  adminPasswordRequired: '新管理员必须设置密码'
};

zh.auth = {
  ...zh.auth,
  welcome: '欢迎回来',
  subtitle: '使用管理员账号访问图书馆后台',
  usernameOrEmail: '用户名或邮箱',
  password: '密码',
  phoneNumber: '电话号码',
  login: '登录',
  forgotPassword: '忘记密码？',
  forgotPasswordTitle: '重置管理员密码',
  resetInstructions: '请输入用户名 / 邮箱以及资料中的电话号码，我们会通过 Telegram 发送验证码。',
  resetCodeInstructions: '输入 Telegram 收到的验证码并设置新密码。',
  resetValidationError: '请填写所有必填字段。',
  resetCodeSent: '验证码已通过 Telegram 发送。',
  resetCodeError: '无法发送 Telegram 验证码，请重试。',
  resetFailure: '无法重置密码，请重试。',
  resetSuccess: '密码已更新，可以重新登录。',
  sendCode: '发送验证码',
  resetPassword: '重置密码',
  resetCodeLabel: '验证码',
  newPassword: '新密码',
  confirmPassword: '确认密码',
  passwordMismatch: '两次输入的密码不一致。',
  loginError: '无法登录，请重试。'
};


