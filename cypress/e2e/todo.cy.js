/* global describe, it, beforeEach, cy */

// E2E-testit testaussuunnitelman luvun 7.2 mukaan (E2E-01–E2E-11).
// Testattava sovellus: tehtava4/ (käynnistys: npm start, http://localhost:5173)

/** Täyttää lomakkeen ja tallentaa tehtävän. */
function addTask(topic, priority = 'medium') {
  cy.get('#topic').clear().type(topic);
  cy.get('#priority').select(priority);
  cy.get('#save-btn').click();
}

/** Palauttaa listan rivin, jonka otsikko on annettu teksti. */
function taskRow(topic) {
  return cy.contains('#task-list .task .title', topic).parents('.task');
}

describe('testaus-todo E2E', () => {
  beforeEach(() => {
    // Palvelin on käynnissä
    cy.request('/health').its('body.status').should('eq', 'ok');
    // localStorage tyhjennetään ennen jokaista testiä
    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });

  // E2E-01 (VT-09)
  it('should show the empty list message when there are no tasks', () => {
    cy.get('#task-list .task').should('have.length', 0);
    cy.get('#empty-state')
      .should('be.visible')
      .and('contain', 'No tasks yet');
  });

  // E2E-02 (VT-01)
  it('should show a new task in the list after Save Task', () => {
    cy.get('#topic').type('Write test plan');
    cy.get('#priority').select('high');
    cy.get('#status').select('in-progress');
    cy.get('#description').type('Chapter 7');
    cy.get('#save-btn').click();

    cy.get('#task-list .task').should('have.length', 1);
    taskRow('Write test plan').within(() => {
      cy.get('.desc').should('have.text', 'Chapter 7');
      cy.contains('.badge', 'High').should('exist');
      cy.contains('.badge', 'In progress').should('exist');
    });
    cy.get('#empty-state').should('not.be.visible');
  });

  // E2E-03 (VT-02)
  it('should not create a task when the topic is empty', () => {
    cy.get('#topic').should('have.value', '');
    cy.get('#save-btn').click();

    cy.get('#task-list .task').should('have.length', 0);
    cy.get('#empty-state').should('be.visible');
  });

  // E2E-04 (VT-04)
  it('should show the changed topic after Edit and Update Task', () => {
    addTask('Original topic');

    taskRow('Original topic').find('[data-action="edit"]').click();
    cy.get('#form-title').should('have.text', 'Edit Task');
    cy.get('#save-btn').should('have.text', 'Update Task');
    cy.get('#topic').should('have.value', 'Original topic');

    cy.get('#topic').clear().type('Updated topic');
    cy.get('#save-btn').click();

    cy.get('#task-list .task').should('have.length', 1);
    cy.contains('#task-list .title', 'Updated topic').should('exist');
    cy.contains('#task-list .title', 'Original topic').should('not.exist');
    cy.get('#form-title').should('have.text', 'Create Task');
  });

  // E2E-05 (VT-05)
  it('should show the task first as done and then unfinished again after Complete and Undo', () => {
    addTask('Toggle me');

    taskRow('Toggle me').find('[data-action="complete"]').click();
    taskRow('Toggle me').should('have.class', 'done');
    taskRow('Toggle me').contains('.badge', 'Done').should('exist');
    taskRow('Toggle me')
      .find('[data-action="complete"]')
      .should('contain', 'Undo')
      .click();

    taskRow('Toggle me').should('not.have.class', 'done');
    taskRow('Toggle me').contains('.badge', 'To do').should('exist');
    taskRow('Toggle me')
      .find('[data-action="complete"]')
      .should('contain', 'Complete');
  });

  // E2E-06 (VT-06)
  it('should keep the task in the list when Delete is cancelled', () => {
    addTask('Keep me');
    cy.on('window:confirm', () => false);

    taskRow('Keep me').find('[data-action="delete"]').click();

    cy.get('#task-list .task').should('have.length', 1);
    cy.contains('#task-list .title', 'Keep me').should('exist');
  });

  // E2E-07 (VT-06)
  it('should remove the task from the list when Delete is confirmed', () => {
    addTask('Delete me');
    cy.on('window:confirm', (text) => {
      expect(text).to.eq('Delete this task?');
      return true;
    });

    taskRow('Delete me').find('[data-action="delete"]').click();

    cy.get('#task-list .task').should('have.length', 0);
    cy.get('#empty-state').should('be.visible');
  });

  // E2E-08 (VT-07)
  it('should clear the form when Reset is pressed', () => {
    cy.get('#topic').type('Unsaved topic');
    cy.get('#priority').select('high');
    cy.get('#status').select('blocked');
    cy.get('#description').type('Unsaved description');

    cy.get('#reset-btn').click();

    cy.get('#topic').should('have.value', '');
    cy.get('#priority').should('have.value', 'medium');
    cy.get('#status').should('have.value', 'todo');
    cy.get('#description').should('have.value', '');
    cy.get('#task-list .task').should('have.length', 0);
  });

  // E2E-09 (VT-08)
  it('should show three tasks with different priorities in the correct order', () => {
    addTask('Low task', 'low');
    addTask('High task', 'high');
    addTask('Medium task', 'medium');

    cy.get('#task-list .task .title').then(($titles) => {
      const titles = [...$titles].map((el) => el.textContent.trim());
      expect(titles).to.deep.equal(['High task', 'Medium task', 'Low task']);
    });
  });

  // E2E-10 (VT-10)
  it('should keep the task in the list after the page is reloaded', () => {
    addTask('Persistent task');
    cy.contains('#task-list .title', 'Persistent task').should('exist');

    cy.reload();

    cy.get('#task-list .task').should('have.length', 1);
    cy.contains('#task-list .title', 'Persistent task').should('exist');
  });

  // E2E-11 (EVT-01)
  it('should show HTML in the topic as plain text and not as bold', () => {
    addTask('<b>testi</b>');

    cy.get('#task-list .task .title')
      .should('have.text', '<b>testi</b>')
      .find('b')
      .should('not.exist');
  });
});
