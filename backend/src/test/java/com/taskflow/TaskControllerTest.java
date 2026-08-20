package com.taskflow;

import com.taskflow.controller.TaskController;
import com.taskflow.model.Task;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class TaskControllerTest {

    private TaskController controller;

    @BeforeEach
    void setUp() {
        controller = new TaskController();
    }

    @Test
    void testGetAllTasksEmpty() {
        List<Task> tasks = controller.getAllTasks();
        assertTrue(tasks.isEmpty());
    }

    @Test
    void testCreateTask() {
        Task task = new Task();
        task.setTitle("Study for CSE 380");
        task.setDescription("Review cloud computing notes");
        task.setPriority("high");

        Task created = controller.createTask(task);

        assertNotNull(created.getId());
        assertEquals("Study for CSE 380", created.getTitle());
        assertEquals("high", created.getPriority());
        assertFalse(created.isCompleted());
    }

    @Test
    void testGetAllTasksAfterCreate() {
        Task task = new Task();
        task.setTitle("Test task");
        controller.createTask(task);

        List<Task> tasks = controller.getAllTasks();
        assertEquals(1, tasks.size());
    }

    @Test
    void testDeleteTask() {
        Task task = new Task();
        task.setTitle("Delete me");
        Task created = controller.createTask(task);

        ResponseEntity<Void> response = controller.deleteTask(created.getId());
        assertEquals(200, response.getStatusCode().value());
        assertTrue(controller.getAllTasks().isEmpty());
    }

    @Test
    void testDeleteTaskNotFound() {
        ResponseEntity<Void> response = controller.deleteTask("fake-id");
        assertEquals(404, response.getStatusCode().value());
    }

    @Test
    void testUpdateTask() {
        Task task = new Task();
        task.setTitle("Original");
        Task created = controller.createTask(task);

        Task updated = new Task();
        updated.setTitle("Updated");
        updated.setCompleted(true);

        ResponseEntity<Task> response = controller.updateTask(created.getId(), updated);
        assertEquals(200, response.getStatusCode().value());
        assertEquals("Updated", response.getBody().getTitle());
        assertTrue(response.getBody().isCompleted());
    }
}
