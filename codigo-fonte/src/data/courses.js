/**
 * courses.js — Catálogo de cursos e aulas.
 * Em produção viria da API (GET /cursos). Aqui fica estático para o protótipo.
 */
export const courses = [
  {
    id: 'informatica-basica',
    icon: '💻',
    cat: 'Informática',
    title: 'Primeiros Passos no Computador',
    desc: 'Aprenda a ligar, usar o mouse, o teclado e organizar arquivos com confiança.',
    cor: 'linear-gradient(135deg,#2a8f76,#13503f)',
    professor: 'Rafael Mendes',
    lessons: [
      { id: 'l1', t: 'Conhecendo as partes do computador', d: '6 min' },
      { id: 'l2', t: 'Ligando e desligando com segurança', d: '5 min' },
      { id: 'l3', t: 'Usando o mouse e o teclado', d: '8 min' },
      { id: 'l4', t: 'Abrindo e fechando programas', d: '7 min' },
      { id: 'l5', t: 'Salvando e organizando arquivos', d: '9 min' },
    ],
  },
  {
    id: 'internet-segura',
    icon: '🌐',
    cat: 'Internet',
    title: 'Navegando na Internet com Segurança',
    desc: 'Como pesquisar, reconhecer golpes e usar o navegador no dia a dia.',
    cor: 'linear-gradient(135deg,#3b7dd8,#1d4f97)',
    professor: 'Ana Beatriz Souza',
    lessons: [
      { id: 'l1', t: 'O que é a internet e como acessá-la', d: '5 min' },
      { id: 'l2', t: 'Fazendo pesquisas no navegador', d: '7 min' },
      { id: 'l3', t: 'Reconhecendo golpes e sites falsos', d: '9 min' },
      { id: 'l4', t: 'Senhas seguras e privacidade', d: '8 min' },
    ],
  },
  {
    id: 'word-textos',
    icon: '📄',
    cat: 'Office',
    title: 'Escrevendo Textos no Word',
    desc: 'Crie currículos, cartas e documentos com formatação básica.',
    cor: 'linear-gradient(135deg,#f4a32c,#d9851a)',
    professor: 'Carlos Henrique Lima',
    lessons: [
      { id: 'l1', t: 'Criando seu primeiro documento', d: '6 min' },
      { id: 'l2', t: 'Formatando texto: negrito, tamanho e cor', d: '7 min' },
      { id: 'l3', t: 'Montando um currículo simples', d: '10 min' },
    ],
  },
  {
    id: 'excel-planilhas',
    icon: '📊',
    cat: 'Office',
    title: 'Planilhas no Excel para o Dia a Dia',
    desc: 'Controle gastos da casa e organize informações em tabelas simples.',
    cor: 'linear-gradient(135deg,#22a06b,#157a4d)',
    professor: 'Juliana Alves',
    lessons: [
      { id: 'l1', t: 'Conhecendo linhas, colunas e células', d: '6 min' },
      { id: 'l2', t: 'Controlando gastos da casa', d: '9 min' },
      { id: 'l3', t: 'Somando valores automaticamente', d: '8 min' },
    ],
  },
  {
    id: 'email',
    icon: '📧',
    cat: 'Internet',
    title: 'Criando e Usando seu E-mail',
    desc: 'Abra uma conta de e-mail, envie mensagens e anexe arquivos.',
    cor: 'linear-gradient(135deg,#7b61c9,#523f8e)',
    professor: 'Marcos Pereira',
    lessons: [
      { id: 'l1', t: 'Criando sua conta de e-mail', d: '7 min' },
      { id: 'l2', t: 'Enviando e respondendo mensagens', d: '6 min' },
      { id: 'l3', t: 'Anexando fotos e documentos', d: '5 min' },
    ],
  },
  {
    id: 'celular',
    icon: '📱',
    cat: 'Informática',
    title: 'Usando o Celular com Autonomia',
    desc: 'Aplicativos essenciais, configurações e serviços públicos digitais.',
    cor: 'linear-gradient(135deg,#e0653f,#b8401f)',
    professor: 'Patrícia Gomes',
    lessons: [
      { id: 'l1', t: 'Ajustando as configurações básicas', d: '6 min' },
      { id: 'l2', t: 'Instalando aplicativos com segurança', d: '7 min' },
      { id: 'l3', t: 'Acessando serviços públicos (gov.br)', d: '9 min' },
    ],
  },
]

export function findCourse(id) {
  return courses.find((c) => c.id === id)
}
