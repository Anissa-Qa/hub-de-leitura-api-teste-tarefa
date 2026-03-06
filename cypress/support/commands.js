// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('geraToken', (email, senha) => {
    cy.request({
        method: 'POST', 
        url: 'login', 
        body: {
            email: email,
            password: senha
        }
    }).then((response) => {
       expect(response.status).to.equal(200) 
       return response.body.token
    })
 })

 Cypress.Commands.add('cadastrarUsuario', (nome, email, senha) =>{
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": nome,
                "email": email,
                "password": senha
            }
        }).then(response => {
            expect(response.status).to.equal(201)
            return response.body.user.id
        })
 })

 Cypress.Commands.add('deletarLivro', (token, id) => {
  return cy.api({
    method: 'DELETE',
    url: `books/${id}`,
    headers: {
      Authorization: token
    }
  })
})

Cypress.Commands.add('cadastrarLivro', (token, title, author, category, total_copies) => {

   const bookData = {
      title: title || `Livro Teste ${Date.now()}`,
      author: author || `Autor Teste`,
      category: category || `Categoria Teste`,
      total_copies: total_copies || 5
   }

   return cy.api({
        method: 'POST',
        url: 'books',
        headers: { Authorization: token },
        body: bookData
   })

})

Cypress.Commands.add('atualizarLivro', (token, id, title, author, category, total_copies) => {
     return cy.api ({
          method: 'PUT',
          url: `books/${id}`,
          headers: { Authorization: token },
          body: {
               title: title, 
               author: author,
               category: category,
               total_copies: total_copies
          }
     })
})


