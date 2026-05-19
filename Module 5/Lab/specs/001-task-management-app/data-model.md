# Data Model: Task Management App

## Entities

### Task
A task represents a single work item that the user can create, edit, complete, and group.

- `id` (string): Unique task identifier, generated client-side.
- `title` (string): Required short description of the task.
- `description` (string): Optional detailed notes.
- `dueDate` (string|null): Optional due date in ISO 8601 format.
- `priority` ("low" | "medium" | "high" | "none"): Optional priority value.
- `projectId` (string|null): Optional reference to a project/list grouping.
- `completed` (boolean): Whether the task is complete.
- `createdAt` (string): ISO timestamp when the task was created.
- `updatedAt` (string): ISO timestamp when the task was last changed.

### Project/List
A grouping construct that organizes tasks by context or goal.

- `id` (string): Unique project/list identifier.
- `name` (string): Required group name.
- `color` (string|null): Optional accent color for visual differentiation.
- `createdAt` (string): Timestamp for when the project/list was created.

### Filter State
UI state describing the current task subset.

- `status` ("all" | "active" | "completed" | "overdue"): Current status filter.
- `projectId` (string|null): Current selected project/list filter.
- `searchQuery` (string): Current search term.
- `sortOrder` ("date" | "priority" | "title"): Current sort preference.

## Relationships

- `Task.projectId` optionally references `Project/List.id`.
- A `Project/List` can own zero or more tasks.
- Filter state is derived from UI, not persisted as part of the canonical task model.

## Validation Rules

- `title` must be present and non-empty.
- `description` may be empty.
- `dueDate`, if present, must be a valid ISO 8601 date string.
- `priority` must be one of the known values or default to `none`.
- `projectId` must either be `null` or the ID of an existing project/list.
- `completed` must be a boolean.

## LocalStorage Schema

Store one root object keyed by `task-manager:data`.

```json
{
  "tasks": [ /* Task[] */ ],
  "projects": [ /* Project/List[] */ ],
  "preferences": {
    "lastProjectId": "...",
    "lastFilter": {
      "status": "active",
      "searchQuery": "",
      "sortOrder": "date"
    }
  }
}
```

## State Transitions

- `active` → `completed` when a task is marked done.
- `completed` → `active` when a task is reopened.
- A task becomes `overdue` when `dueDate` is before the current date/time and `completed` is false.
- Sorting, filtering, and search update the UI view without mutating task state.
