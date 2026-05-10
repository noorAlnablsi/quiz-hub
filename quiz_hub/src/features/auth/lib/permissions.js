import { ROLES } from '../types/roles'

export const rolePermissions = {
  [ROLES.STUDENT]: ['exam:take'],
  [ROLES.PROVIDER]: ['exam:create', 'analytics:view'],
  [ROLES.INSTITUTION]: ['users:manage', 'exam:assign'],
  [ROLES.ADMIN]: ['*'],
}
