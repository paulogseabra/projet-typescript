/**
 * Interface que define a estrutura de um Livro.
 */
interface Livro {
  id: number;
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
}

/**
 * Classe responsável por gerenciar o acervo da biblioteca.
 * Encapsula a lógica de negócio e protege o array de livros.
 */
class Biblioteca {
  private acervo: Livro[] = [];
  private proximoId: number = 1;

  /**
   * Adiciona um novo livro ao acervo. 
   * O ID é gerado automaticamente para evitar duplicatas.
   */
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

  /**
   * Lista todos os livros cadastrados de forma formatada.
   */
  listarAcervo(): void {
    if (this.acervo.length === 0) {
      console.log("📭 A biblioteca está vazia.");
      return;
    }

    console.log("\n📚 === ACERVO ATUALIZADO (Total: " + this.acervo.length + " livros) ===");
    console.table(this.acervo.map(l => ({
      ID: l.id,
      Título: l.titulo,
      Autor: l.autor,
      Ano: l.ano,
      Status: l.disponivel ? "✅ Disponível" : "❌ Emprestado"
    })));
  }

  /**
   * Tenta realizar o empréstimo de um livro pelo ID.
   */
  emprestarLivro(id: number): void {
    const livro = this.encontrarPorId(id);

    if (!livro) {
      console.error(`⚠️ Erro: Livro com ID ${id} não encontrado.`);
      return;
    }

    if (!livro.disponivel) {
      console.warn(`⚠️ Aviso: O livro "${livro.titulo}" já está sob empréstimo.`);
      return;
    }

    livro.disponivel = false;
    console.log(`📖 Sucesso! Você pegou "${livro.titulo}" emprestado.`);
  }

  /**
   * Realiza a devolução de um livro.
   */
  devolverLivro(id: number): void {
    const livro = this.encontrarPorId(id);

    if (livro && !livro.disponivel) {
      livro.disponivel = true;
      console.log(`🔙 O livro "${livro.titulo}" foi devolvido à prateleira.`);
    } else {
      console.log("⚠️ Este livro já está disponível ou não existe.");
    }
  }

  /**
   * Método auxiliar privado para busca interna por ID.
   */
  private encontrarPorId(id: number): Livro | undefined {
    return this.acervo.find(l => l.id === id);
  }
}

// =============================================
// Execução e Testes
// =============================================

const minhaBiblioteca = new Biblioteca();

// Adicionando os 3 primeiros livros
minhaBiblioteca.adicionarLivro("O Hobbit", "J.R.R. Tolkien", 1937);
minhaBiblioteca.adicionarLivro("1984", "George Orwell", 1949);
minhaBiblioteca.adicionarLivro("Limites da Fundação", "Isaac Asimov", 1982);
minhaBiblioteca.adicionarLivro("O Alquimista", "Paulo Coelho", 1988);
minhaBiblioteca.adicionarLivro("Dom Quixote", "Miguel de Cervantes", 1605);
minhaBiblioteca.adicionarLivro("O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943);
minhaBiblioteca.adicionarLivro("Cem Anos de Solidão", "Gabriel García Márquez", 1967);
minhaBiblioteca.adicionarLivro("O Retrato de Dorian Gray", "Oscar Wilde", 1890);
minhaBiblioteca.adicionarLivro("Ensaio sobre a Cegueira", "José Saramago", 1995);
minhaBiblioteca.adicionarLivro("A Metamorfose", "Franz Kafka", 1915);
minhaBiblioteca.adicionarLivro("Orgulho e Preconceito", "Jane Austen", 1813);
minhaBiblioteca.adicionarLivro("O Código Da Vinci", "Dan Brown", 2003);
minhaBiblioteca.adicionarLivro("Crime e Castigo", "Fiódor Dostoiévski", 1866);
minhaBiblioteca.adicionarLivro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954);
minhaBiblioteca.adicionarLivro("Harry Potter e a Pedra Filosofal", "J.K. Rowling", 1997);

// Exibindo o acervo completo e testando operações
minhaBiblioteca.listarAcervo();

console.log("\n--- Testando Operações ---");
minhaBiblioteca.emprestarLivro(1);
minhaBiblioteca.emprestarLivro(15); 
minhaBiblioteca.emprestarLivro(11);
minhaBiblioteca.emprestarLivro(5);
minhaBiblioteca.emprestarLivro(2);
minhaBiblioteca.emprestarLivro(3);
minhaBiblioteca.emprestarLivro(4);
minhaBiblioteca.listarAcervo();