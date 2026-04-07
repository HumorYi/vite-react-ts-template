export interface RouteMeta {
  title: string; // 页面标题
  auth?: boolean; // 是否需要登录鉴权
  permission?: boolean // 是否有权限访问页面
  roles?: string[]; // 允许的角色
  keepAlive?: boolean; // 是否缓存页面
  icon?: string; // 菜单图标
  [key: string]: any
}