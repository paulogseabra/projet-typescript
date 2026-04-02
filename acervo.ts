interface Livro {
  id: number;
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
  responsavel?: string;
  dataDevolucao?: string;
}

class Biblioteca {
  private acervo: Livro[] = [];
  private proximoId: number = 1;

  adicionarLivro(titulo: string, autor: string, ano: number): void {
    const novoLivro: Livro = {
      id: this.proximoId++,
      titulo,
      autor,
      ano,
      disponivel: true
    };
    this.acervo.push(novoLivro);
    console.log(`✅ Livro "${titulo}" adicionado com sucesso! (ID: ${novoLivro.id})`);
  }

  listarLivros(): void {
    if (this.acervo.length === 0) {
      console.log("📭 O acervo está vazio.");
      return;
    }

    console.log("\n📚 === LISTAGEM DE LIVROS ===\n");

    const header =
      `${"ID".padEnd(5)}` +
      `${"Título".padEnd(38)}` +
      `${"Autor".padEnd(28)}` +
      `${"Ano".padEnd(7)}` +
      `${"Status".padEnd(13)}` +
      `${"Responsável".padEnd(20)}` +
      `${"Devolução"}`;

    const separator = "─".repeat(125);

    console.log(header);
    console.log(separator);

    this.acervo.forEach(livro => {
      const status = livro.disponivel
        ? "\x1b[32mDisponível \x1b[0m"
        : "\x1b[31mEmprestado \x1b[0m";

      const responsavel = livro.responsavel ?? "─";
      const dataDevolucao = livro.dataDevolucao ?? "─";

      const linha =
        `${String(livro.id).padEnd(5)}` +
        `${livro.titulo.padEnd(38)}` +
        `${livro.autor.padEnd(28)}` +
        `${String(livro.ano).padEnd(7)}` +
        `${status}` +
        `${responsavel.padEnd(20)}` +
        `${dataDevolucao}`;

      console.log(linha);
    });

    console.log(separator);
  }

  emprestarLivro(id: number, responsavel: string, dataDevolucao: string): void {
    const livro = this.acervo.find(l => l.id === id);

    if (!livro) {
      console.log(`⚠️ Livro com ID ${id} não encontrado.`);
      return;
    }

    if (!livro.disponivel) {
      console.log(`⚠️ "${livro.titulo}" já está emprestado para ${livro.responsavel}.`);
      return;
    }

    livro.disponivel = false;
    livro.responsavel = responsavel;
    livro.dataDevolucao = dataDevolucao;
    console.log(`📖 "${livro.titulo}" emprestado para ${responsavel}. Devolução até: ${dataDevolucao}`);
  }

  devolverLivro(id: number): void {
    const livro = this.acervo.find(l => l.id === id);

    if (!livro) {
      console.log(`⚠️ Livro com ID ${id} não encontrado.`);
      return;
    }

    if (livro.disponivel) {
      console.log(`⚠️ "${livro.titulo}" já está disponível.`);
      return;
    }

    const responsavel = livro.responsavel;
    livro.disponivel = true;
    delete livro.responsavel;
    delete livro.dataDevolucao;
    console.log(`🔄 "${livro.titulo}" devolvido por ${responsavel} com sucesso!`);
  }
}

// =============================================
// Demonstração
// =============================================

const meuProjeto = new Biblioteca();

meuProjeto.adicionarLivro("O Hobbit", "J.R.R. Tolkien", 1937);
meuProjeto.adicionarLivro("1984", "George Orwell", 1949);
meuProjeto.adicionarLivro("Limites da Fundação", "Isaac Asimov", 1982);
meuProjeto.adicionarLivro("O Alquimista", "Paulo Coelho", 1988);
meuProjeto.adicionarLivro("Dom Quixote", "Miguel de Cervantes", 1605);
meuProjeto.adicionarLivro("O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943);
meuProjeto.adicionarLivro("Cem Anos de Solidão", "Gabriel García Márquez", 1967);
meuProjeto.adicionarLivro("O Retrato de Dorian Gray", "Oscar Wilde", 1890);
meuProjeto.adicionarLivro("Ensaio sobre a Cegueira", "José Saramago", 1995);
meuProjeto.adicionarLivro("A Metamorfose", "Franz Kafka", 1915);
meuProjeto.adicionarLivro("Orgulho e Preconceito", "Jane Austen", 1813);
meuProjeto.adicionarLivro("O Código Da Vinci", "Dan Brown", 2003);
meuProjeto.adicionarLivro("Crime e Castigo", "Fiódor Dostoiévski", 1866);
meuProjeto.adicionarLivro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954);
meuProjeto.adicionarLivro("Harry Potter e a Pedra Filosofal", "J.K. Rowling", 1997);

console.log("\n--- Empréstimos ---");
meuProjeto.emprestarLivro(1,  "Carlos Souza",    "10/04/2025");
meuProjeto.emprestarLivro(3,  "Ana Lima",         "12/04/2025");
meuProjeto.emprestarLivro(5,  "Roberto Alves",    "15/04/2025");
meuProjeto.emprestarLivro(8,  "Fernanda Costa",   "08/04/2025");
meuProjeto.emprestarLivro(11, "Marcos Pereira",   "20/04/2025");
meuProjeto.emprestarLivro(14, "Juliana Martins",  "18/04/2025");

console.log("\n--- Acervo completo ---");
meuProjeto.listarLivros();

console.log("\n--- Devolução ---");
meuProjeto.devolverLivro(3);

console.log("\n--- Acervo após devolução ---");
meuProjeto.listarLivros();