import { Plano } from ".";

export type RootStackParamList = {
  Login: undefined;
  Cadastro: undefined;
  Tabs: undefined;
  Home: undefined;
  PerfilProfissional: { tipo?: string };
  GerandoPlano: { profile?: any; profileId?: string };
  PlanoGerado: { plano: Plano };
  HistoricoPlanos: undefined;
};
