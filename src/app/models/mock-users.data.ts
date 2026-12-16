export interface MockUser {
  username: string;
  password: string;
  rol: string;
  nombre: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    username: 'admin',
    password: '123',
    rol: 'ADMIN',
    nombre: 'Usuario Administrador',
  },
  {
    username: 'operador',
    password: '123',
    rol: 'OPERADOR',
    nombre: 'Operador de Monitoreo',
  },
];