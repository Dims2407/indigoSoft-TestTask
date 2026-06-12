# Bug Reports (exploratory testing notes)

1) Title: Add button creates empty task when pressing Enter twice
   - Severity: Medium
   - Priority: P2
   - Environment: dev server (local)
   - Steps:
     1. Focus new task input
     2. Type `Test` and press Enter
     3. Immediately press Enter again before UI clears
   - Actual: An extra empty task item appears
   - Expected: Empty submission should be ignored
   - Notes: Likely race between input clearing and handler; reproduce and add debounce/guard.

2) Title: Very long titles break layout
   - Severity: Low
   - Priority: P3
   - Steps:
     1. Add a task with 5000 characters
   - Actual: Task item stretches, overlapping controls on small viewports
   - Expected: Title should wrap or truncate with ellipsis

3) Title: Deleting a task briefly shows stale state after slow network
   - Severity: Medium
   - Priority: P2
   - Steps:
     1. Add task, then delete it while throttling network (2s)
   - Actual: Task visually removed, but if server responds error, UI doesn't restore and shows inconsistent state
   - Expected: Show undo or error toast and restore if delete failed

4) Title: Edit input loses focus on save sometimes
   - Severity: Low
   - Priority: P3
   - Steps:
     1. Click Edit, change title, click Save quickly
   - Actual: Save triggers but sometimes input value not captured
   - Expected: Ensure edit input value is read consistently

Notes on prioritization: focus first on race conditions around input handling and network resilience (bugs 1 & 3). Visual issues (bug 2) can be scheduled later.
