# Test Cases for Angular Todo App

1. Add new task (Positive)
   - Given the app is open
   - When user enters `Buy milk` into the new task input and presses Enter
   - Then a task with title `Buy milk` appears in the list

2. Add empty task (Negative)
   - Given the app is open
   - When user leaves the new task input empty and clicks `Add`
   - Then no new task is added

3. Toggle task completion (Positive)
   - Given a task `Task A` exists unchecked
   - When user clicks its checkbox
   - Then the task is marked completed (UI `completed` class)

4. Edit task (Positive)
   - Given a task `Old title` exists
   - When user clicks `Edit`, changes title to `New title` and saves
   - Then the list shows `New title`

5. Delete task (Positive)
   - Given a task exists
   - When user clicks `Delete` for that task
   - Then the task disappears from the list

6. Filters (All / Active / Completed) (Positive)
   - Given tasks with mixed completion statuses exist
   - When user selects `Active`
   - Then only active tasks are visible; `Completed` shows only completed

7. Long title handling (Boundary)
   - Given user enters a very long title (5k chars)
   - When user adds the task
   - Then the title is accepted and displayed (no crash)

8. Rapid add/delete (Edge)
   - Given user rapidly adds and deletes tasks
   - When operations are performed quickly
   - Then app remains responsive; no uncaught errors

9. API delay handling (Edge / Negative)
   - Given JSONPlaceholder may delay up to 2s
   - When adding/updating tasks with network delay
   - Then UI should eventually reflect server response (no infinite spinner)

10. Server-generated ID behavior (Edge)
    - Given server returns generated IDs on POST
    - When user adds a task
    - Then the task appears with stable identity allowing edit/delete afterwards
