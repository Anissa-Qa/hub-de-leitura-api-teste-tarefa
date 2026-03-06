// <reference types="cypress" />

describe('Testes da Funcionalidade Catálogo de Livros', () => {

     let token
     let bookId
     let deleteBook
     let cadastrarLivro
     let atualizarLivro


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

          cy.cadastrarLivro(token, uniqueTitle, "Autor Teste", "Literatura", 3)
               .then((response) => {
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
               expect(response.body.message).to.equal('"title" is not allowed to be empty')
          })
     })

     it('PUT - Deve atualizar um livro existente', () => {
          cy.atualizarLivro(token, 6, "Livro Teste Atualizado", "Autor Teste", "Literatura", 5)
               .then((response) => {
                    expect(response.status).to.equal(200)
                    expect(response.body.message)
                         .to.equal('Livro atualizado com sucesso.')
               })
     })

it('DELETE - Deve criar e deletar um livro dinamicamente', () => {

    cy.cadastrarLivro(token)
      .then((createResponse) => {

        expect(createResponse.status).to.equal(201)

       const bookId = createResponse.body.book.id

        cy.deletarLivro(token, bookId)
          .then((deleteResponse) => {

            expect(deleteResponse.status).to.equal(200)
            expect(deleteResponse.body.message)
              .to.equal('Livro deletado com sucesso.')

          })
 })

})
})   


