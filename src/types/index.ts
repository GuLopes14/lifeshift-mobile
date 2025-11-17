export type User = {
  email: string;
  uid: string;
};

export type UserForm = {
  email: string;
  password: string;
};

export type Profile = {
  id: string;
  userId: string;
  profissaoAtual: string;
  profissaoDesejada: string;
  habilidadesAtuais: string;
  createdAt: Date;
};

export type Curso = {
  mes: number;
  nome: string;
  plataforma: string;
  link: string;
};

export type Plano = {
  id: string;
  userId: string;
  profileId: string;
  profissaoAtual: string;
  profissaoDesejada: string;
  cursos: Curso[];
  dicas: string[];
  createdAt: Date;
  isFavorito?: boolean;
};
