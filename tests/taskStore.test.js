// @vitest-environment jsdom
/* global localStorage */
import { describe, it, expect, beforeEach } from 'vitest';
import {
  createTask,
  updateTask,
  toggleTaskCompletion,
  sortTasks,
  escapeHtml,
  saveTasks,
  loadTasks,
} from '../tehtava4/public/taskStore.js';

const STORAGE_KEY = 'todo_tasks_v1';
const NOW = 1_700_000_000_000;

/** Lomakkeen oletusarvot (index.html / resetForm), kun käyttäjä kirjoittaa vain otsikon. */
function formPayload(overrides = {}) {
  return {
    topic: 'Write test plan',
    priority: 'medium',
    status: 'todo',
    description: '',
    ...overrides,
  };
}

describe('createTask', () => {
  // YT-01 (VT-01, VT-03)
  it('should create a task with medium priority and todo status when only the topic is given', () => {
    // Arrange
    const payload = formPayload();

    // Act
    const task = createTask(payload, NOW);

    // Assert
    expect(task.topic).toBe('Write test plan');
    expect(task.priority).toBe('medium');
    expect(task.status).toBe('todo');
    expect(task.completed).toBe(false);
    expect(task.id).toMatch(/^t_/);
    expect(task.createdAt).toBe(NOW);
    expect(task.updatedAt).toBe(NOW);
  });

  // YT-02 (VT-01)
  // Huom: createTask ei itse poista välilyöntejä, vaan app.js tekee sen
  // (inputTopic.value.trim()) ennen kuin createTask kutsutaan. Siksi
  // trimmauksen lopputulos tarkistetaan E2E-testillä, ja tämä testi
  // varmistaa, että createTask tallentaa otsikon täsmälleen annettuna.
  it('should keep the topic exactly as given (trimming is done in app.js)', () => {
    // Arrange
    const payload = formPayload({ topic: '  Write test plan  ' });

    // Act
    const task = createTask(payload, NOW);

    // Assert
    expect(task.topic).toBe('  Write test plan  ');
  });
});

describe('updateTask', () => {
  // YT-03 (VT-04)
  it('should change the topic and keep the same id', () => {
    // Arrange
    const original = createTask(formPayload(), NOW);

    // Act
    const updated = updateTask(
      original,
      formPayload({ topic: 'Updated topic' }),
      NOW + 1000
    );

    // Assert
    expect(updated.topic).toBe('Updated topic');
    expect(updated.id).toBe(original.id);
    expect(updated.createdAt).toBe(NOW);
    expect(updated.updatedAt).toBe(NOW + 1000);
  });
});

describe('toggleTaskCompletion', () => {
  // YT-04 (VT-05)
  it('should mark an unfinished task as done', () => {
    // Arrange
    const task = createTask(formPayload(), NOW);

    // Act
    const toggled = toggleTaskCompletion(task, NOW + 1000);

    // Assert
    expect(toggled.completed).toBe(true);
    expect(toggled.status).toBe('done');
  });

  // YT-05 (VT-05)
  it('should set a done task back to todo when undone', () => {
    // Arrange
    const task = createTask(formPayload({ status: 'done' }), NOW);

    // Act
    const toggled = toggleTaskCompletion(task, NOW + 1000);

    // Assert
    expect(toggled.completed).toBe(false);
    expect(toggled.status).toBe('todo');
  });
});

describe('sortTasks', () => {
  // YT-06 (VT-08)
  it('should put unfinished tasks first and high priority before low', () => {
    // Arrange
    const doneHigh = createTask(formPayload({ topic: 'done high', priority: 'high', status: 'done' }), NOW);
    const low = createTask(formPayload({ topic: 'low', priority: 'low' }), NOW);
    const high = createTask(formPayload({ topic: 'high', priority: 'high' }), NOW);
    const medium = createTask(formPayload({ topic: 'medium', priority: 'medium' }), NOW);
    const input = [doneHigh, low, high, medium];

    // Act
    const sorted = sortTasks(input);

    // Assert
    expect(sorted.map((t) => t.topic)).toEqual(['high', 'medium', 'low', 'done high']);
    expect(input[0]).toBe(doneHigh); // alkuperäistä taulukkoa ei muuteta
  });
});

describe('escapeHtml', () => {
  // YT-07 (EVT-01)
  it('should convert < and > to a safe form', () => {
    // Arrange
    const input = '<script>alert(1)</script>';

    // Act
    const result = escapeHtml(input);

    // Assert
    expect(result).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(result).not.toContain('<');
    expect(result).not.toContain('>');
  });
});

describe('saveTasks and loadTasks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // YT-08 (VT-10)
  it('should load the same tasks that were saved', () => {
    // Arrange
    const tasks = [
      createTask(formPayload({ topic: 'First' }), NOW),
      createTask(formPayload({ topic: 'Second', priority: 'high' }), NOW + 1),
    ];

    // Act
    saveTasks(tasks);
    const loaded = loadTasks();

    // Assert
    expect(loaded).toEqual(tasks);
  });

  // YT-09 (EVT-02)
  it('should return an empty list and not crash when stored data is broken', () => {
    // Arrange
    localStorage.setItem(STORAGE_KEY, '{this is not valid json');

    // Act
    const loaded = loadTasks();

    // Assert
    expect(loaded).toEqual([]);
  });
});
