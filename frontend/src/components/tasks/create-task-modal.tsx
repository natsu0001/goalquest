"use client";
import { useState } from "react";
import type {  FormEvent } from "react";
import type { Task, TaskPriority } from "@/types/task";

interface CreateTaskModalProps {
  onClose: () => void;
  onCreate: (task: Task) => void;
}

export default function CreateTaskModal({
  onClose,
  onCreate,
}: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || new Date().toISOString().slice(0, 10),
      status: "pending",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onCreate(newTask);
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        className="task-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-heading">
          <div>
            <span className="eyebrow">TASK MANAGEMENT</span>
            <h2 id="modal-title">Create a task</h2>
          </div>

          <button className="close-button" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="form-field">
            Task title
            <input
              autoFocus
              required
              maxLength={100}
              placeholder="What needs to be done?"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>

          <label className="form-field">
            Description
            <textarea
              rows={3}
              placeholder="Add some details..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>

          <div className="form-row">
            <label className="form-field">
              Priority
              <select
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as TaskPriority)
                }
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <label className="form-field">
              Due date
              <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
              />
            </label>
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>

            <button className="primary-button" type="submit">
              Create task
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}