describe('API Tests - JSONPlaceholder', () => {

  it('GET - Deve listar todos os usuários', () => {
    cy.request('/users').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.be.an('array')
      expect(response.body.length).to.be.greaterThan(0)
    })
  })

  it('GET - Deve retornar usuário específico', () => {
    cy.request('/users/1').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('id', 1)
      expect(response.body).to.have.property('name')
    })
  })

  it('POST - Deve criar um novo usuário', () => {
    cy.request('POST', '/users', {
      name: 'Fernando',
      job: 'QA Engineer'
    }).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body.name).to.eq('Fernando')
      expect(response.body).to.have.property('id')
    })
  })

  it('PUT - Deve atualizar um usuário', () => {
    cy.request('PUT', '/users/1', {
      name: 'Fernando Updated',
      job: 'Senior QA'
    }).then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body.name).to.eq('Fernando Updated')
    })
  })

  it('DELETE - Deve remover um usuário', () => {
    cy.request('DELETE', '/users/1').then((response) => {
      expect(response.status).to.eq(200)
    })
  })

})