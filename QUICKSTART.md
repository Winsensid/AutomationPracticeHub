# 🗺️ Quick Start Guide

## For Learners

### 1️⃣ Start at the Homepage
Open `index.html` in your browser to see all available practice sections.

### 2️⃣ Choose Your Path

**New to automation?** → Start with **Forms Page**
- Learn to fill inputs, select dropdowns, and submit forms
- Build confidence with basic selectors

**Know the basics?** → Try **Dynamic Content Page**
- Master explicit waits and loading states
- Handle elements that appear/disappear

**Ready for more?** → Jump to **Interactions Page**
- Handle JavaScript alerts and modals
- Extract data from tables

**Want a challenge?** → Tackle **Advanced Page**
- Drag & drop, hover actions, iframes
- Multiple windows and complex scenarios

## For Instructors

### Teaching Order
1. **Forms** - Foundation (30-45 mins)
2. **Dynamic** - Waits and timing (30 mins)
3. **Interactions** - Dialogs and tables (30 mins)
4. **Advanced** - Complex scenarios (45-60 mins)

### Key Concepts by Page

#### Forms Page
- CSS Selectors (ID, class, name)
- Text input: `.fill()` / `.send_keys()`
- Dropdowns: `.selectOption()` / `Select()`
- Radio/Checkbox: `.check()` / `.click()`

#### Dynamic Page
- Explicit waits: `waitFor()` / `WebDriverWait`
- Element visibility
- Text content changes
- Progress tracking

#### Interactions Page
- Alert handling: `page.on('dialog')` / `Alert()`
- Modal interactions
- Table traversal
- Data extraction

#### Advanced Page
- Drag & drop: `.dragTo()` / `ActionChains`
- Hover: `.hover()` / `.move_to_element()`
- Frame switching: `.frameLocator()` / `.switch_to.frame()`
- Window handling: context management

## Testing Tips

### Selector Strategy (Priority Order)
1. **ID** - Most stable: `#firstName`
2. **data-testid** - Best practice: `[data-testid="first-name-input"]`
3. **Name** - Forms: `[name="experience"]`
4. **CSS Class** - Less stable: `.btn-primary`
5. **XPath** - Last resort (not shown in hints)

### Common Patterns

#### Playwright
```javascript
// Wait for element
await page.locator('#loadedContent').waitFor();

// Fill form
await page.locator('#firstName').fill('John');

// Select dropdown
await page.locator('#country').selectOption('usa');

// Click checkbox
await page.locator('#fw-playwright').check();

// Handle alert
page.on('dialog', dialog => dialog.accept());
```

#### Selenium (Python)
```python
# Wait for element
wait = WebDriverWait(driver, 10)
element = wait.until(EC.visibility_of_element_located((By.ID, 'loadedContent')))

# Fill form
driver.find_element(By.ID, 'firstName').send_keys('John')

# Select dropdown
select = Select(driver.find_element(By.ID, 'country'))
select.select_by_value('usa')

# Click checkbox
driver.find_element(By.ID, 'fw-playwright').click()

# Handle alert
alert = Alert(driver)
alert.accept()
```

## Running the Site

### Quick Start
```bash
# Navigate to folder
cd Automation-practice

# Option 1: Python server
python -m http.server 8000

# Option 2: Node.js server
npx http-server -p 8000

# Then open: http://localhost:8000
```

### VS Code Live Server
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## Practice Exercises

### Beginner Level
- [ ] Fill and submit the complete form
- [ ] Select multiple skills from multi-select
- [ ] Wait for the 3-second delayed content
- [ ] Show and hide the hidden element
- [ ] Handle all three alert types

### Intermediate Level
- [ ] Wait for progress bar to reach 100%
- [ ] Add 5 items to dynamic list
- [ ] Extract all names from the data table
- [ ] Open and submit the modal form
- [ ] Click edit button for a specific user

### Advanced Level
- [ ] Drag all 3 items to drop zone
- [ ] Hover and select from dropdown menu
- [ ] Type in iframe input and click button
- [ ] Open new tab and switch to it
- [ ] Enable button and click it
- [ ] Scroll to trigger infinite loading

## Troubleshooting

### Element Not Found
- Check if selector hint matches your code
- Ensure page is fully loaded
- Use explicit waits

### Timing Issues
- Don't use fixed delays (sleep)
- Always use explicit waits
- Wait for specific conditions

### Frame/Window Issues
- Remember to switch contexts
- Switch back after interaction
- Track window handles properly

---

**Need help?** Check the README.md for complete code examples!
