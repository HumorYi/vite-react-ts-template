export enum RouterPermission {
  // 动态路由 / 动态角色
  DYNAMIC = 'dynamic',
  // 固定路由，多个角色
  ROLE = 'role',
  // 固定路由，单个角色，只需登录
  AUTH = 'auth'
}

export const ROUTER_PERMISSION_TYPE = RouterPermission.ROLE
