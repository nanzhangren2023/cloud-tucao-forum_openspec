## ADDED Requirements

### Requirement: Create comment
The system SHALL allow users to create a new comment on a post. Comments CAN optionally reply to another comment (parentId).

#### Scenario: Create top-level comment
- **WHEN** user submits a new comment with content, postId, and author name (no parentId)
- **THEN** system creates the comment as a top-level comment and returns the created data

#### Scenario: Create reply comment
- **WHEN** user submits a new comment with content, postId, author name, and parentId
- **THEN** system creates the comment as a reply to the parent comment and returns the created data

#### Scenario: Create comment with empty content
- **WHEN** user submits a new comment with empty content
- **THEN** system returns validation error indicating content is required

#### Scenario: Create comment with non-existent post
- **WHEN** user submits a comment for a post that does not exist
- **THEN** system returns 404 error indicating post not found

### Requirement: List comments for a post
The system SHALL return all comments for a specific post, organized in a tree structure to reflect reply relationships. Comments SHALL be ordered by creation time (oldest first within each branch).

#### Scenario: Get comments for a post
- **WHEN** user requests comments for a post
- **THEN** system returns comments in tree structure with reply relationships

#### Scenario: Get comments when no comments exist
- **WHEN** user requests comments for a post with no comments
- **THEN** system returns empty array

### Requirement: Delete comment
The system SHALL allow users to delete an existing comment. Deleting a comment SHALL NOT delete its replies (they become orphaned but remain).

#### Scenario: Delete comment successfully
- **WHEN** user deletes an existing comment
- **THEN** system marks the comment as deleted (soft delete) and returns success confirmation

#### Scenario: Delete non-existent comment
- **WHEN** user attempts to delete a comment that does not exist
- **THEN** system returns 404 error indicating comment not found