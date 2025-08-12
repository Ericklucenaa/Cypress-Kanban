/// <reference types="cypress" />

describe("Automação do Quadro Kanban - Fluxo Completo", () => {
  beforeEach(() => {
    cy.visit("https://kanban-dusky-five.vercel.app");
  });

  it("deve adicionar tarefas em todas as listas e criar uma nova lista, depois validar criação e excluir todas", () => {
    // Adicionar tarefa à lista "To do"
    cy.get("[id=\"📝  To DoCreateTask\"] > div > p").click();
    cy.get("[id=\"📝  To DoCreateTask\"] > div > form > input").type("Teste A Fazer");
    cy.get("[id=\"📝  To DoCreateTask\"] > div > form > div > button").click();
    cy.contains("Teste A Fazer").should("be.visible");

    // Adicionar tarefa à lista "In Progress"
    cy.get("[id=\"💻  In ProgressCreateTask\"] > div > p").click();
    cy.get("[id=\"💻  In ProgressCreateTask\"] > div > form > input").type("Teste Em Progresso");
    cy.get("[id=\"💻  In ProgressCreateTask\"] > div > form > div > button").click();
    cy.contains("Teste Em Progresso").should("be.visible");

    // Adicionar tarefa à lista "Done"
    cy.get("[id=\"🚀  DoneCreateTask\"] > div > p").click();
    cy.get("[id=\"🚀  DoneCreateTask\"] > div > form > input").type("Teste Concluído");
    cy.get("[id=\"🚀  DoneCreateTask\"] > div > form > div > button").click();
    cy.contains("Teste Concluído").should("be.visible");

    // Criar nova lista
    cy.get("div.sc-jqUVSM.kJTISr > div > p").click();
    cy.get("div.sc-jqUVSM.kJTISr > div > form > input").type("Lista de Teste");
    cy.get("div.sc-jqUVSM.kJTISr > div > form > div > button").click();
    cy.contains("Lista de Teste").should("be.visible");

    // Validar que todos os itens foram criados com sucesso
    cy.contains("Teste A Fazer").should("be.visible");
    cy.contains("Teste Em Progresso").should("be.visible");
    cy.contains("Teste Concluído").should("be.visible");
    cy.contains("Lista de Teste").should("be.visible");

    // Excluir tarefas e validar exclusão
    cy.get("#__next > div > div.drop-list > div:nth-child(1) > div > div:nth-child(5) > div > header > svg").click({ force: true });
    cy.contains("Teste A Fazer").should("not.exist");

    cy.get("#__next > div > div.drop-list > div:nth-child(2) > div > div:nth-child(2) > div > header > svg").click({ force: true });
    cy.contains("Teste Em Progresso").should("not.exist");

    cy.get("#__next > div > div.drop-list > div:nth-child(3) > div > div:nth-child(4) > div > header > svg").click({ force: true });
    cy.contains("Teste Concluído").should("not.exist");

    cy.contains("Lista de Teste").parent().find("svg").click({ force: true });
    cy.contains("Lista de Teste").should("not.exist");
  });

  it("deve alternar o tema Light/Dark", () => {
    // Verificar o tema inicial (dark por padrão)
    cy.get("html").should("have.css", "background-color", "rgb(22, 24, 28)"); // Cor de fundo para tema escuro

    // Clicar no botão de alternância de tema
    cy.get("input[type=\'checkbox\']").click({ force: true });

    // Verificar se o tema mudou para light
    cy.get("html").should("have.css", "background-color", "rgb(225, 232, 237)"); // Cor de fundo para tema claro

    // Clicar novamente para voltar ao tema dark
    cy.get("input[type=\'checkbox\']").click({ force: true });

    // Verificar se o tema voltou para dark
    cy.get("html").should("have.css", "background-color", "rgb(22, 24, 28)"); // Cor de fundo para tema escuro
  });
});