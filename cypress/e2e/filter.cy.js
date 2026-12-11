/* global describe, it, beforeEach, cy */

// Tehtävä 10: prioriteettisuodatus (All / Low / Med / High -napit listan yläpuolella)

/** Täyttää lomakkeen ja tallentaa tehtävän. */
function addTask(topic, priority) {
  cy.get('#topic').clear().type(topic);
  cy.get('#priority').select(priority);
  cy.get('#save-btn').click();
}

/** Tarkistaa, että listassa näkyvät täsmälleen annetut otsikot. */
function shouldShowTitles(expected) {
  cy.get('#task-list .task .title').should(($titles) => {
    const titles = [...$titles].map((el) => el.textContent.trim()).sort();
    expect(titles).to.deep.equal([...expected].sort());
  });
}

describe('Priority filter', () => {
  beforeEach(() => {
    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
    addTask('Low task', 'low');
    addTask('Medium task', 'medium');
    addTask('High task', 'high');
    addTask('Second high task', 'high');
  });

  it('should show all tasks and have All selected by default', () => {
    cy.get('[data-filter="all"]').should('have.class', 'active');
    cy.get('#task-list .task').should('have.length', 4);
  });

  const cases = [
    { filter: 'low', titles: ['Low task'] },
    { filter: 'medium', titles: ['Medium task'] },
    { filter: 'high', titles: ['High task', 'Second high task'] },
  ];

  cases.forEach(({ filter, titles }) => {
    it(`should show only ${filter} priority tasks when ${filter} is clicked`, () => {
      cy.get(`[data-filter="${filter}"]`).click();

      cy.get(`[data-filter="${filter}"]`)
        .should('have.class', 'active')
        .and('have.attr', 'aria-pressed', 'true');
      cy.get('[data-filter="all"]').should('not.have.class', 'active');
      cy.get('#task-list .task').should('have.length', titles.length);
      shouldShowTitles(titles);
    });
  });

  it('should show all tasks again when All is clicked', () => {
    cy.get('[data-filter="low"]').click();
    cy.get('#task-list .task').should('have.length', 1);

    cy.get('[data-filter="all"]').click();

    cy.get('[data-filter="all"]').should('have.class', 'active');
    cy.get('[data-filter="low"]').should('not.have.class', 'active');
    shouldShowTitles(['Low task', 'Medium task', 'High task', 'Second high task']);
  });

  it('should show a message when no task has the selected priority', () => {
    cy.get('[data-filter="low"]').click();
    cy.contains('#task-list .task', 'Low task').find('[data-action="delete"]').click();

    cy.get('#task-list .task').should('have.length', 0);
    cy.get('#empty-state')
      .should('be.visible')
      .and('have.text', 'No tasks with this priority.');

    cy.get('[data-filter="all"]').click();
    cy.get('#task-list .task').should('have.length', 3);
    cy.get('#empty-state').should('not.be.visible');
  });

  it('should keep the filter on when a new task is added', () => {
    cy.get('[data-filter="medium"]').click();

    addTask('New low task', 'low');
    shouldShowTitles(['Medium task']);

    addTask('New medium task', 'medium');
    shouldShowTitles(['Medium task', 'New medium task']);
  });
});
