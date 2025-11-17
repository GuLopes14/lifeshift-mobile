import { generativeModel } from './firebaseService';

type ProfileInput = {
  nomeCompleto?: string;
  profissaoAtual: string;
  profissaoDesejada: string;
  habilidadesAtuais: string;
  nivelExperiencia?: string;
};

export async function generateCareerPlan(profile: ProfileInput) {
  const system = `Você é um gerador de planos de carreira. Receba um perfil de usuário e gere um JSON válido com os campos:\n- profissaoAtual (string)\n- profissaoDesejada (string)\n- cursos: array de EXATAMENTE 6 objetos com { mes(number), nome(string), plataforma(string), link(string) } - IMPORTANTE: EXATAMENTE 6 MESES, UM CURSO POR MÊS, SEM REPETIÇÃO\n- dicas: array de strings (curtas)\nRetorne SOMENTE JSON válido.`;

  const prompt = `Perfil:\nNome: ${profile.nomeCompleto || ''}\nProfissão atual: ${profile.profissaoAtual}\nProfissão desejada: ${profile.profissaoDesejada}\nHabilidades: ${profile.habilidadesAtuais}\nNível: ${profile.nivelExperiencia || 'Não informado'}\n\nGere um plano prático e realista de aprendizado em EXATAMENTE 6 MESES (mês 1 a 6), com UM ÚNICO curso por mês (sem repetição de mês), recomendado (incluir plataforma e link quando possível) e 3-5 dicas práticas. Seja sucinto e responda somente com JSON.`;

  try {
    const res = await generativeModel.generateContent([
      { text: system },
      { text: prompt + '\n\nResponda apenas com JSON.' },
    ] as any);

    const text = res.response.text() ?? '{}';
    let parsed: any = {};
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      const m = text.match(/\{[\s\S]*\}/);
      if (m) {
        try { parsed = JSON.parse(m[0]); } catch {}
      }
    }

    // Normalize output to expected shape
    const cursos = (parsed.cursos || []).map((c: any, idx: number) => ({
      mes: Number(c.mes ?? idx + 1),
      nome: String(c.nome || c.nomeCurso || c.title || '') || '',
      plataforma: String(c.plataforma || c.platform || 'Online'),
      link: String(c.link || c.url || ''),
    }));

    const dicas = parsed.dicas || parsed.tips || parsed.recommendations || [];

    return {
      profissaoAtual: parsed.profissaoAtual || profile.profissaoAtual,
      profissaoDesejada: parsed.profissaoDesejada || profile.profissaoDesejada,
      cursos,
      dicas,
    };
  } catch (error) {
    console.error('Erro ao gerar plano com AI:', error);
    throw error;
  }
}

export default { generateCareerPlan };