// <reference types="cypress" />

describe('Testes da Funcionalidade Catálogo de Livros', () => {

     let token
     let bookId

     beforeEach(() => {
          cy.geraToken('admin@biblioteca.com', 'admin123')
               .then(tkn => {
                    token = tkn
               })
     })

     it('GET - Deve listar livros com filtros e paginação', () => {
          cy.api({
               method: 'GET',
               url: 'books',
               headers: { Authorization: token },
               qs: {
                    page: 1,
                    limit: 20,
                    search: 'Iracema'
               }
          }).then(response => {
               expect(response.status).to.equal(200)
          })
     })

     it('GET - Deve obter detalhes de um livro específico', () => {
          cy.api({
               method: 'GET',
               url: 'books/2',
               headers: { Authorization: token }
          }).then((response) => {
               expect(response.status).to.equal(200)
          })
     })

     it('POST - Deve cadastrar um novo livro com sucesso', () => {

          const uniqueTitle = `Livro Teste ${Date.now()}`
          const uniqueIsbn = `978-85-260-${Date.now()}`

          cy.api({
               method: 'POST',
               url: 'books',
               headers: { Authorization: token },
               body: {
                    title: uniqueTitle,
                    author: "José de Alencar",
                    category: "Literatura Brasileira",
                    isbn: uniqueIsbn,
                    total_copies: 3
               }
          }).then((response) => {

               expect(response.status).to.equal(201)

               bookId = response.body.book.id
               expect(bookId).to.exist
          })
     })

     it('POST - Deve rejeitar cadastro de livro sem título', () => {

          cy.api({
               method: 'POST',
               url: 'books',
               headers: { Authorization: token },
               failOnStatusCode: false,
               body: {
                    title: "",
                    author: "Autor Teste",
                    category: "Literatura",
                    total_copies: 3
               }
          }).then((response) => {

               expect(response.status).to.equal(400)

               expect(response.body.message)
                    .to.equal('"title" is not allowed to be empty')

          })
     })

     it('PUT - Deve atualizar um livro existente', () => {

          cy.api({
               method: 'PUT',
               url: 'books/52',
               headers: { Authorization: token },
               body: {
                    title: "Livro Atualizado Direto 10",
                    author: "Autor Atualizado",
                    description: "Descrição nova",
                    category: "Categoria Atualizada",
                    editor: "Editora X",
                    language: "Português",
                    publication_year: 2025,
                    pages: 320,
                    format: "Físico",
                    total_copies: 6,
                    available_copies: 6
               }
          }).then((response) => {

               expect(response.status).to.equal(200)

               expect(response.body.message)
                    .to.equal('Livro atualizado com sucesso.')

          })

     })

     it('DELETE - Deve deletar um livro previamente cadastrado', () => {

          cy.api({
               method: 'DELETE',
               url: 'books/33',
               headers: { Authorization: token }
          }).then((deleteResponse) => {

               expect(deleteResponse.status).to.equal(200)

               expect(deleteResponse.body.message)
                    .to.equal('Livro deletado com sucesso.')

          })

     })

})
