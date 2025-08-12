package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

import com.example.demo.model.Task;

@Service
public class TaskService {

	private final List<Task> tasks = new CopyOnWriteArrayList<>();
	private final AtomicLong sequence = new AtomicLong();

	public Task create(Task task) {
		task.setId(sequence.incrementAndGet());
		tasks.add(task);
		return task;
	}

	public List<Task> getTasks() {
		return new ArrayList<>(tasks);
	}

}
