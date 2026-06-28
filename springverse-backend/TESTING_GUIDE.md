# Springverse Application Testing Guide

## Prerequisites

### Backend Setup
1. **PostgreSQL Database**
   ```bash
   # Create database
   createdb springverse
   
   # Or using psql
   psql -U postgres
   CREATE DATABASE springverse;
   ```

2. **Update application.properties**
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/springverse
   spring.datasource.username=joel
   spring.datasource.password=1234
   ```

3. **Start Backend**
   ```bash
   cd springverse-backend
   ./mvnw spring-boot:run
   ```
   Backend should start on `http://localhost:8087`

### Frontend Setup
1. **Install Dependencies**
   ```bash
   cd springverse-frontend
   npm install
   ```

2. **Start Frontend**
   ```bash
   npm run dev
   ```
   Frontend should start on `http://localhost:5173`

---

## End-to-End Testing Scenarios

### Scenario 1: New User Onboarding

**Objective:** Test complete user registration and first-time experience

**Steps:**
1. Open `http://localhost:5173`
2. Navigate to Login page
3. Create a new account with username and display name
4. Observe daily login notification (first time login)
5. **Expected Results:**
   - User is created in database
   - User receives welcome notification
   - User starts at Level 1 with 0 XP
   - Streak is set to 1 day
   - Daily login XP awarded (10 XP)
   - Dashboard loads with empty progress

**Verification:**
```sql
SELECT * FROM users ORDER BY id DESC LIMIT 1;
-- Should show: streak_days = 1, total_xp = 10, current_level = 1
```

---

### Scenario 2: Lesson Completion Flow

**Objective:** Test lesson completion with XP, achievement, and quest tracking

**Steps:**
1. Log in as existing user
2. Navigate to Dashboard
3. Go to Roadmap or Courses
4. Start a course (e.g., "Java Fundamentals")
5. Open first lesson in Learning Workspace
6. Read through the lesson content
7. Click "Complete Lesson" button
8. **Expected Results:**
   - XP notification appears (+50 XP or lesson XP reward)
   - Daily quest progress updates (1/1 lesson complete)
   - "First Step" achievement unlocks (if first lesson)
   - User XP and level updates in header
   - Lesson marked as completed in sidebar

**Verification:**
```sql
-- Check lesson progress
SELECT * FROM user_lesson_progress WHERE user_id = 1;

-- Check XP increase
SELECT total_xp, current_level FROM users WHERE id = 1;

-- Check achievements
SELECT * FROM user_achievements WHERE user_id = 1;

-- Check daily quest
SELECT * FROM daily_quest_logs WHERE user_id = 1 AND quest_date = CURRENT_DATE;
```

---

### Scenario 3: Quiz Submission and Feedback

**Objective:** Test quiz answering with explanations and XP rewards

**Steps:**
1. In Learning Workspace, scroll to quiz section
2. Read quiz question
3. Select an answer option
4. Click "Submit Answer"
5. **Expected Results:**
   - If correct:
     * Green success card appears
     * Shows "+25 XP earned" (or quiz XP reward)
     * Displays explanation (if available)
     * XP notification toast appears
     * Daily quest progress updates (quizzes answered)
   - If incorrect:
     * Red error card appears
     * Highlights correct answer in green
     * Shows explanation
     * No XP earned

**Verification:**
```sql
-- Check quiz was recorded
SELECT COUNT(*) FROM user_lesson_progress WHERE user_id = 1;

-- Check daily quest quiz progress
SELECT quizzes_aced FROM daily_quest_logs WHERE user_id = 1 AND quest_date = CURRENT_DATE;
```

---

### Scenario 4: AI Tutor Interaction

**Objective:** Test AI tutor with context awareness and quest tracking

**Steps:**
1. In Learning Workspace, use AI Tutor panel on right
2. Try suggested questions or type custom question
3. Send message to AI
4. Wait for response
5. **Expected Results:**
   - Question sent with lesson context
   - AI response appears in chat
   - Daily quest progress updates (1/1 AI question)
   - Quest complete notification if all quests done

**Verification:**
```sql
-- Check AI question was tracked
SELECT ai_questions_asked FROM daily_quest_logs WHERE user_id = 1 AND quest_date = CURRENT_DATE;
```

---

### Scenario 5: Daily Login Streak

**Objective:** Test consecutive day login tracking and rewards

**Test Day 1:**
1. Log in for the first time
2. Verify streak = 1, XP awarded = 10
3. Log out

**Test Day 2:**
1. Update system date to next day (or wait 24 hours)
2. Log in again
3. **Expected Results:**
   - Streak increases to 2
   - XP awarded = 12 (10 + 2)
   - Notification shows streak milestone
   - PlayerCard shows 2-day streak

**Test Day 4 (After Missing Day 3):**
1. Update system date to 2 days later
2. Log in
3. **Expected Results:**
   - Streak resets to 1 (missed a day)
   - XP awarded = 10 (base amount)

**Verification:**
```sql
-- Check streak and last login
SELECT streak_days, last_login_date, total_xp FROM users WHERE id = 1;
```

---

### Scenario 6: Achievement Unlocking

**Objective:** Test achievement unlock conditions and notifications

**Test "Java Rookie" Achievement (5 lessons):**
1. Complete 5 lessons consecutively
2. On 5th lesson completion:
   - Achievement unlocked notification appears
   - Shows "+100 XP" reward
   - Achievement appears in grid as unlocked

**Test Level-based Achievements:**
1. Earn enough XP to reach Level 2 (500 XP)
2. **Expected Results:**
   - Level up notification appears
   - "Spring Initiate" achievement unlocks
   - Additional 150 XP awarded for achievement

**Verification:**
```sql
-- Check unlocked achievements
SELECT achievement_id, unlocked_at FROM user_achievements WHERE user_id = 1;

-- Check XP includes achievement bonuses
SELECT total_xp FROM users WHERE id = 1;
```

---

### Scenario 7: Daily Quest Completion

**Objective:** Test all 4 daily quests and completion rewards

**Steps:**
1. Start new day with fresh quests
2. Complete 1 lesson → Lesson quest complete
3. Answer 2 quizzes correctly → Quiz quest complete
4. Ask AI Tutor 1 question → AI quest complete
5. Complete a lesson in under 5 minutes → Speed challenge complete
6. **Expected Results:**
   - Each quest shows progress (1/1, 2/2, etc.)
   - Quest completion notifications appear
   - "All quests complete" message shows
   - Total XP from quests: 135 XP (50 + 25 + 10 + 50)

**Verification:**
```sql
SELECT * FROM daily_quest_logs WHERE user_id = 1 AND quest_date = CURRENT_DATE;
-- Should show: lessons_completed >= 1, quizzes_aced >= 2, 
--              ai_questions_asked >= 1, speed_challenge_completed = true
```

---

### Scenario 8: Leaderboard Rankings

**Objective:** Test global leaderboard and user ranking

**Setup:**
Create multiple test users with different XP amounts:
```sql
-- User 1: 2000 XP
UPDATE users SET total_xp = 2000 WHERE id = 1;

-- Create additional users
INSERT INTO users (username, display_name, total_xp, current_level, streak_days)
VALUES 
  ('testuser2', 'Test User 2', 1500, 3, 5),
  ('testuser3', 'Test User 3', 3000, 4, 10),
  ('testuser4', 'Test User 4', 500, 2, 2);
```

**Steps:**
1. Navigate to Leaderboard page
2. **Expected Results:**
   - Users sorted by total XP (highest first)
   - Top 3 have gold, silver, bronze styling
   - Current user row is highlighted
   - Current user's rank shown in banner
   - All users show: rank, avatar, name, level, streak, XP

**Verification:**
- Ranking order matches XP order
- User's rank number is correct
- Rank #1 has gold gradient background

---

### Scenario 9: Dashboard Overview

**Objective:** Test dashboard displays all gamification data

**Prerequisites:**
- Complete several lessons
- Answer some quizzes
- Unlock a few achievements
- Build a streak

**Steps:**
1. Navigate to Dashboard
2. **Expected Results:**
   - **Player Card** shows:
     * Display name, avatar, level, title
     * XP progress bar to next level
     * Stats: streak, level, total XP
   - **Daily Quests Card** shows:
     * Today's quest progress
     * Quest completion percentages
   - **Stats Card** shows:
     * Current streak days
     * Total XP
     * Achievements unlocked count
     * Lessons completed count
   - **Leaderboard Preview** shows:
     * Top 5 users
     * Current user's rank
   - **Quick Actions** has working links
   - **Achievement Grid** shows:
     * All 20 achievements
     * Unlocked vs locked states

---

### Scenario 10: Notification System

**Objective:** Test all notification types and animations

**Test Notifications:**

1. **XP Gain** (Purple gradient):
   - Complete a lesson
   - Should show: "+50 XP" with lesson name

2. **Level Up** (Orange gradient):
   - Earn enough XP to level up
   - Should show: "Level Up! 🎉" with new level

3. **Achievement** (Green gradient):
   - Unlock an achievement
   - Should show: "Achievement Unlocked!" with icon and name

4. **Streak Milestone** (Red gradient):
   - Log in with 3, 7, 14, or 30-day streak
   - Should show: "X-Day Streak! 🔥"

5. **Quest Complete** (Purple gradient):
   - Complete a daily quest
   - Should show: "Quest Complete!" with quest name

**Expected Behavior:**
- Notifications slide in from right
- Auto-dismiss after 3-6 seconds
- Can manually close with X button
- Multiple notifications stack vertically
- Icons have bounce animation
- Mobile responsive (full width on mobile)

---

## API Endpoint Testing

### Using cURL or Postman

**1. Register User**
```bash
curl -X POST http://localhost:8087/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","displayName":"Test User","avatarUrl":""}'
```

**2. Get User**
```bash
curl http://localhost:8087/api/users/1
```

**3. Daily Login**
```bash
curl -X POST http://localhost:8087/api/users/1/daily-login
```

**4. Complete Lesson**
```bash
curl -X POST http://localhost:8087/api/progress/users/1/lessons/1/complete
```

**5. Get Daily Quests**
```bash
curl http://localhost:8087/api/quests/daily/1
```

**6. Get User Achievements**
```bash
curl http://localhost:8087/api/achievements/1
```

**7. Check Achievements**
```bash
curl -X POST http://localhost:8087/api/achievements/check/1
```

**8. Get Leaderboard**
```bash
curl http://localhost:8087/api/leaderboard?userId=1&limit=10
```

**9. Submit Quiz Answer**
```bash
curl -X POST http://localhost:8087/api/lessons/1/quizzes/answer \
  -H "Content-Type: application/json" \
  -d '{"quizId":1,"selectedOptionId":1,"userId":1}'
```

---

## Database Verification Queries

**Check User Progress:**
```sql
SELECT 
  u.username,
  u.total_xp,
  u.current_level,
  u.streak_days,
  u.last_login_date,
  COUNT(DISTINCT ulp.id) as lessons_completed,
  COUNT(DISTINCT ua.id) as achievements_unlocked
FROM users u
LEFT JOIN user_lesson_progress ulp ON u.id = ulp.user_id
LEFT JOIN user_achievements ua ON u.id = ua.user_id
WHERE u.id = 1
GROUP BY u.id;
```

**Check Daily Quest Status:**
```sql
SELECT * FROM daily_quest_logs 
WHERE user_id = 1 AND quest_date = CURRENT_DATE;
```

**Check Achievement Progress:**
```sql
SELECT achievement_id, unlocked_at 
FROM user_achievements 
WHERE user_id = 1 
ORDER BY unlocked_at DESC;
```

**Check Leaderboard:**
```sql
SELECT 
  u.username,
  u.display_name,
  u.total_xp,
  u.current_level,
  u.streak_days,
  ROW_NUMBER() OVER (ORDER BY u.total_xp DESC) as rank
FROM users u
ORDER BY u.total_xp DESC
LIMIT 10;
```

---

## Known Issues & Troubleshooting

### Issue 1: Backend Not Starting
**Error:** `Connection refused to PostgreSQL`
**Solution:**
1. Verify PostgreSQL is running: `pg_ctl status`
2. Check database exists: `psql -l | grep springverse`
3. Verify credentials in `application.properties`

### Issue 2: Frontend API Calls Failing
**Error:** `Network Error` or `CORS`
**Solution:**
1. Verify backend is running on port 8087
2. Check `apiClient.js` baseURL matches backend port
3. Ensure CORS is configured in backend

### Issue 3: Notifications Not Appearing
**Solution:**
1. Check `NotificationProvider` is wrapping app in `main.jsx`
2. Verify `NotificationContainer` is in `AppLayout.jsx`
3. Check browser console for errors

### Issue 4: Achievements Not Unlocking
**Solution:**
1. Verify `AchievementService.checkAndUnlock()` is called after actions
2. Check achievement conditions in service
3. Verify database has `user_achievements` table
4. Check for duplicate unlocks (unique constraint on user_id + achievement_id)

### Issue 5: Daily Quests Not Updating
**Solution:**
1. Verify quest hooks in `QuizController`, `AITutor`, `ProgressService`
2. Check `DailyQuestService` is being called
3. Verify `daily_quest_logs` table exists
4. Check date logic for quest reset

---

## Performance Testing

### Load Testing Endpoints

**Test Concurrent Users:**
```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:8087/api/users/1

# Test leaderboard with many users
ab -n 500 -c 5 http://localhost:8087/api/leaderboard?userId=1&limit=50
```

**Database Query Performance:**
```sql
-- Explain analyze for leaderboard query
EXPLAIN ANALYZE
SELECT * FROM users ORDER BY total_xp DESC LIMIT 50;

-- Add index if slow
CREATE INDEX idx_users_total_xp ON users(total_xp DESC);
```

---

## Test Checklist

### Backend
- [ ] User registration creates user with correct defaults
- [ ] Daily login awards correct XP and updates streak
- [ ] Lesson completion awards XP and updates progress
- [ ] Quiz submission tracks correct/incorrect answers
- [ ] Achievement conditions correctly evaluated
- [ ] Daily quests track progress accurately
- [ ] Leaderboard returns correctly sorted users
- [ ] API endpoints return correct HTTP status codes
- [ ] Database constraints prevent duplicate data

### Frontend
- [ ] Dashboard loads without errors
- [ ] Leaderboard displays rankings correctly
- [ ] Learning Workspace shows lessons and quizzes
- [ ] AI Tutor sends and receives messages
- [ ] Notifications appear and auto-dismiss
- [ ] PlayerCard shows correct user stats
- [ ] Daily quests display current progress
- [ ] Achievement grid shows lock/unlock states
- [ ] Navigation between pages works
- [ ] Mobile responsive layout works

### Integration
- [ ] Complete lesson → XP gained → Level checked → Achievements checked
- [ ] Answer quiz → XP gained → Quest updated → Leaderboard updated
- [ ] Daily login → Streak updated → XP awarded → Notification shown
- [ ] Level up → Achievement checked → Notification shown
- [ ] Achievement unlock → XP awarded → User updated

### User Experience
- [ ] Smooth animations and transitions
- [ ] Clear visual feedback for actions
- [ ] Intuitive navigation flow
- [ ] Helpful error messages
- [ ] Loading states during API calls

---

## Automated Testing Ideas

### Backend Unit Tests
```java
@Test
public void testDailyLoginStreakIncrement() {
    // Given: User with last login yesterday
    User user = createTestUser();
    user.setLastLoginDate(LocalDate.now().minusDays(1));
    user.setStreakDays(5);
    
    // When: Daily login called today
    DailyLoginResponse response = userService.handleDailyLogin(user.getId());
    
    // Then: Streak should increase
    assertEquals(6, response.getStreakDays());
    assertTrue(response.isStreakIncreased());
}

@Test
public void testAchievementUnlock() {
    // Given: User with 4 lessons completed
    User user = createTestUser();
    completeNLessons(user, 4);
    
    // When: Complete 5th lesson
    progressService.completeLesson(user.getId(), lessonId);
    AchievementResponse response = achievementService.checkAndUnlock(user.getId());
    
    // Then: "Java Rookie" achievement unlocked
    assertTrue(response.getUnlockedIds().contains(2));
    assertEquals(1, response.getNewlyUnlocked().size());
}
```

### Frontend Integration Tests
```javascript
describe('Lesson Completion Flow', () => {
  it('should award XP and update progress', async () => {
    // Mock API calls
    const mockCompleteLesson = jest.fn().mockResolvedValue({
      xpEarned: 50
    });
    
    // Render learning workspace
    render(<LearningWorkspace />);
    
    // Click complete button
    fireEvent.click(screen.getByText('Complete Lesson'));
    
    // Verify API called
    expect(mockCompleteLesson).toHaveBeenCalled();
    
    // Verify notification appears
    await waitFor(() => {
      expect(screen.getByText('+50 XP')).toBeInTheDocument();
    });
  });
});
```

---

## Success Criteria

The application is fully functional when:

✅ **User Management**
- New users can register
- Users can log in and out
- User data persists across sessions

✅ **Learning Experience**
- Courses display correctly
- Lessons can be read and completed
- Quizzes can be answered with feedback
- Progress is tracked accurately

✅ **Gamification**
- XP is awarded for all actions
- Levels progress correctly (1-6)
- Achievements unlock at correct milestones
- Daily quests track progress
- Streaks maintain and reset properly
- Leaderboard ranks users correctly

✅ **User Interface**
- Dashboard shows all relevant data
- Notifications appear for all events
- Animations are smooth
- Mobile responsive
- No console errors

✅ **Performance**
- Pages load in < 2 seconds
- API responses in < 500ms
- Smooth scrolling and interactions
- No memory leaks

---

## Conclusion

This testing guide provides comprehensive scenarios to verify all gamification features work correctly. Follow the scenarios in order to test the complete user journey from registration to becoming a top learner on the leaderboard.

For production deployment, consider adding:
- Automated CI/CD testing pipeline
- E2E tests with Cypress or Playwright
- Performance monitoring
- Error tracking (Sentry, etc.)
- Analytics integration

Happy Testing! 🚀
