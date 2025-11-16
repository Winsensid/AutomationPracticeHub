# 🤖 Automation Practice Hub# 🤖 Automation Practice Hub



An interactive website designed for practicing Playwright and Selenium automation testing skills. Each page focuses on a specific automation scenario with clear selectors, hints, and code examples.A comprehensive website designed for practicing **Playwright** and **Selenium** automation testing. This project features a multi-page structure with focused practice scenarios for different automation concepts.



## 📁 Project Structure## 📁 Project Structure



This practice site consists of **10 individual focused pages**, each addressing specific automation testing scenarios:```

Automation-practice/

### 1. **forms.html** - Basic Form Elements 📝├── index.html           # Homepage with navigation

- Text inputs (maxlength: 20 chars)├── forms.html           # Basic form elements

- Email inputs (maxlength: 50 chars)├── dynamic.html         # Dynamic content & waits

- Passwords, Date picker, Range slider├── interactions.html    # Alerts, modals & tables

- Dropdowns (single & multi-select)├── advanced.html        # Advanced scenarios

- Radio buttons, Checkboxes├── styles.css           # Shared styles

- Textarea (maxlength: 500 chars)├── forms.js            # Forms page scripts

- File upload, Form submission & reset├── dynamic.js          # Dynamic page scripts

├── interactions.js     # Interactions page scripts

### 2. **dynamic.html** - Dynamic Content & Waits ⏳├── advanced.js         # Advanced page scripts

- Loading delays (3-second wait)└── README.md           # This file

- Show/hide elements```

- Dynamic list manipulation (max 10 items)

- Progress bar animation## 🎯 What's Included

- Countdown timer

- Dynamic text updates### 🏠 Homepage (index.html)

- Navigation cards to all practice sections

### 3. **alerts.html** - JavaScript Alerts 🔔- Difficulty indicators (Beginner, Intermediate, Advanced)

- JavaScript alert() dialogs- Quick reference for Playwright and Selenium

- Confirm() dialogs- Getting started guide

- Prompt() dialogs

- Result display with user input### 📝 Forms Page (forms.html)

**Difficulty: Beginner**

### 4. **modals.html** - Modal Dialogs 🪟### 📝 Forms Page (forms.html)

- Modal open/close interactions**Difficulty: Beginner**

- Modal form input (maxlength: 50 chars)- Text inputs (text, email, password, date)

- Click outside to dismiss- Dropdowns (single and multi-select)

- Focus management- Radio buttons

- Checkboxes

### 5. **tables.html** - Data Tables 📊- Range sliders

- Table with 4 user rows- Textareas

- Column headers (ID, Name, Email, Role, Status, Actions)- File uploads

- Active/Inactive status badges- Form submission and validation

- Edit buttons per row

- Data extraction practice### ⏳ Dynamic Content Page (dynamic.html)

**Difficulty: Intermediate**

### 6. **iframes.html** - Frame Handling 🖼️- Delayed content loading (3-second delay)

- Basic iframe interaction- Show/hide elements

- Nested iframes (parent → child)- Dynamic list manipulation

- Multiple iframes side-by-side (3 frames)- Progress bar animation

- Frame switching practice- Countdown timer

- Text updates

### 7. **dragdrop.html** - Drag & Drop 🎯- Perfect for practicing explicit waits

- 3 draggable items

- Single drop zone### 🔔 Interactions Page (interactions.html)

- Max 3 drops limit**Difficulty: Intermediate**

- Visual feedback with counter (1/3, 2/3, 3/3)### 🔔 Interactions Page (interactions.html)

**Difficulty: Intermediate**

### 8. **hover.html** - Hover Actions 🖱️- JavaScript alerts

- 3 hover items with tooltips- Confirm dialogs

- CSS-based tooltip display- Prompt inputs

- Hover-triggered dropdown menu- Modal dialog with form inputs

- Data table with multiple columns

### 9. **windows.html** - Multiple Windows 🪟- Row-specific actions

- Open new tab button- Practice handling browser dialogs

- Open new window button (sized 600x400)

- Window/tab content with close buttons### 🚀 Advanced Page (advanced.html)

- Window handle switching practice**Difficulty: Advanced**

- Drag & drop interactions

### 10. **complex.html** - Complex Scenarios ⚡- Hover actions and tooltips

- Enable/disable toggle- Hover dropdown menus

- Conditional input (disabled by default)- iFrames with nested content

- Infinite scroll simulation (max 20 items)- Multiple windows and tabs

- Custom expandable component- Enable/disable button states

- Infinite scroll container

## 🎯 Features- Custom web components



### Hint System 💡## 🚀 Getting Started

- **Toggleable hints** on every page (hidden by default)

- Floating hint button (bottom-right corner)### Option 1: Open Directly in Browser

- Shows CSS selectors, IDs, data-testid attributesSimply open `index.html` in your browser:

- Persists preference using localStorage```bash

open index.html

### Character Limits 🔢# or

- **Small fields**: 20 characterspython -m http.server 8000

- **Email fields**: 50 characters# Then navigate to http://localhost:8000

- **Large fields**: 500 characters```



### Item Limits 📏### Option 2: Use Live Server

- **Dynamic lists**: Maximum 10 itemsIf using VS Code:

- **Drag & drop**: Maximum 3 drops1. Install "Live Server" extension

2. Right-click on `index.html`

## 🚀 Getting Started3. Select "Open with Live Server"



### Quick Start## 📚 Automation Examples

```bash

# Navigate to project directory### Playwright Examples

cd Automation-practice

#### Basic Form Interaction

# Start HTTP server```javascript

python3 -m http.server 8000// Fill text inputs

await page.locator('#firstName').fill('John');

# Open in browserawait page.locator('#lastName').fill('Doe');

http://localhost:8000

```// Select dropdown

await page.locator('#country').selectOption('usa');

## 📋 Learning Path

// Check checkbox

### For Beginners 🎯await page.locator('#fw-playwright').check();

1. **Forms** → Basic interactions

2. **Dynamic Content** → Wait strategies// Click radio button

3. **Alerts** → Dialog handlingawait page.locator('#exp-intermediate').check();



### For Intermediate ⚡// Submit form

1. **Modals** → Overlay interactionsawait page.locator('#submitBtn').click();

2. **Tables** → Data extraction```

3. **iFrames** → Context switching

#### Dynamic Content with Waits

### For Advanced 🔥```javascript

1. **Drag & Drop** → Complex mouse actions// Wait for element to be visible

2. **Hover** → Tooltip interactionsawait page.locator('#loadDataBtn').click();

3. **Multiple Windows** → Window switchingawait page.locator('#loadedContent').waitFor({ state: 'visible' });

4. **Complex Scenarios** → Edge cases

// Wait for progress bar to complete

## 💻 Code Examplesawait page.locator('#startProgressBtn').click();

await expect(page.locator('#progressBar')).toHaveText('100%');

### Playwright```

```javascript

// Fill input#### Handling Alerts

await page.locator('#firstName').fill('John');```javascript

// Handle alert dialog

// Select dropdownpage.on('dialog', async dialog => {

await page.locator('#country').selectOption('usa');  console.log(dialog.message());

  await dialog.accept();

// Handle alert});

page.once('dialog', dialog => dialog.accept());await page.locator('#alertBtn').click();



// Switch to iframe// Handle confirm

const frame = page.frameLocator('#testFrame');page.on('dialog', async dialog => {

await frame.locator('#frameInput').fill('text');  await dialog.accept(); // or dialog.dismiss()

});

// Hoverawait page.locator('#confirmBtn').click();

await page.locator('#hover1').hover();

// Handle prompt

// Drag & droppage.on('dialog', async dialog => {

await page.locator('#drag1').dragTo(page.locator('#dropZone'));  await dialog.accept('Test User');

```});

await page.locator('#promptBtn').click();

### Selenium```

```python

# Fill input#### Working with Modals

driver.find_element(By.ID, 'firstName').send_keys('John')```javascript

// Open modal

# Select dropdownawait page.locator('#openModalBtn').click();

Select(driver.find_element(By.ID, 'country')).select_by_value('usa')

// Interact with modal

# Handle alertawait page.locator('#modalInput').fill('Test data');

alert = driver.switch_to.alertawait page.locator('#modalSubmitBtn').click();

alert.accept()

// Close modal

# Switch to iframeawait page.locator('#closeModal').click();

driver.switch_to.frame('testFrame')```

driver.find_element(By.ID, 'frameInput').send_keys('text')

driver.switch_to.default_content()#### Table Data Extraction

```javascript

# Hover// Get all table rows

ActionChains(driver).move_to_element(element).perform()const rows = await page.locator('#usersTable tbody tr').all();



# Drag & drop// Extract data from specific row

ActionChains(driver).drag_and_drop(source, target).perform()const row = page.locator('tr[data-id="1"]');

```const name = await row.locator('td:nth-child(2)').textContent();

const email = await row.locator('td:nth-child(3)').textContent();

## 📂 File Organization

// Click edit button for specific row

```await page.locator('button[data-row="1"]').click();

Automation-practice/```

├── index.html              # Homepage with 10 practice cards

├── forms.html              # Basic form elements#### Drag and Drop

├── dynamic.html            # Dynamic content & waits```javascript

├── alerts.html             # JavaScript alerts// Drag and drop

├── modals.html             # Modal dialogsconst source = page.locator('#drag1');

├── tables.html             # Data tablesconst target = page.locator('#dropZone');

├── iframes.html            # Frame handlingawait source.dragTo(target);

├── dragdrop.html           # Drag & drop```

├── hover.html              # Hover actions

├── windows.html            # Multiple windows#### Hover Actions

├── complex.html            # Complex scenarios```javascript

├── styles.css              # Shared styles// Hover over element

├── common.js               # Hint toggle functionalityawait page.locator('#hover1').hover();

├── forms.js                # Forms page scripts

├── dynamic.js              # Dynamic page scripts// Hover to reveal dropdown

├── alerts.js               # Alerts page scriptsawait page.locator('#dropdownTrigger').hover();

├── modals.js               # Modals page scriptsawait page.locator('#menu-option1').click();

├── tables.js               # Tables page scripts```

├── dragdrop.js             # Drag & drop scripts

├── windows.js              # Windows page scripts#### Working with iFrames

├── complex.js              # Complex scenarios scripts```javascript

└── README.md               # This file// Switch to iframe

```const frame = page.frameLocator('#testFrame');

await frame.locator('#frameInput').fill('Test in iframe');

## 🎓 Best Practicesawait frame.locator('#frameButton').click();

```

1. Use **data-testid attributes** for stable selectors

2. Implement **explicit waits** for dynamic content#### Multiple Windows

3. **Handle alerts/confirms** before triggering```javascript

4. **Switch iframe context** before interaction// Handle new tab/window

5. **Store window handles** before opening new windowsconst [newPage] = await Promise.all([

6. **Verify element state** (enabled/visible) before action  context.waitForEvent('page'),

  page.locator('#openNewTab').click()

## 📝 Tips]);



- Click "💡 Show Hints" button to reveal all selectors// Interact with new page

- Every element has clear IDs and test attributesawait newPage.waitForLoadState();

- Code examples on each page for Playwright & Selenium// ... perform actions on newPage

- Limits enforced to simulate realistic scenarios

await newPage.close();

## 🤝 Contributing```



Feel free to add new scenarios, improve interactions, or enhance documentation!### Selenium (Python) Examples



## 🎉 Happy Automating!#### Basic Form Interaction

```python

Master Playwright and Selenium with hands-on practice. Start with `index.html` and begin your automation journey! 💻✨from selenium import webdriver

from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select

driver = webdriver.Chrome()
driver.get('http://localhost:8000')

# Fill text inputs
driver.find_element(By.ID, 'firstName').send_keys('John')
driver.find_element(By.ID, 'lastName').send_keys('Doe')

# Select dropdown
select = Select(driver.find_element(By.ID, 'country'))
select.select_by_value('usa')

# Check checkbox
driver.find_element(By.ID, 'fw-selenium').click()

# Click radio button
driver.find_element(By.ID, 'exp-intermediate').click()

# Submit form
driver.find_element(By.ID, 'submitBtn').click()
```

#### Dynamic Content with Waits
```python
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# Wait for element to be visible
driver.find_element(By.ID, 'loadDataBtn').click()
wait = WebDriverWait(driver, 10)
element = wait.until(EC.visibility_of_element_located((By.ID, 'loadedContent')))

# Wait for progress bar completion
driver.find_element(By.ID, 'startProgressBtn').click()
wait.until(lambda d: d.find_element(By.ID, 'progressBar').text == '100%')
```

#### Handling Alerts
```python
from selenium.webdriver.common.alert import Alert

# Handle alert
driver.find_element(By.ID, 'alertBtn').click()
alert = Alert(driver)
print(alert.text)
alert.accept()

# Handle confirm
driver.find_element(By.ID, 'confirmBtn').click()
alert = Alert(driver)
alert.accept()  # or alert.dismiss()

# Handle prompt
driver.find_element(By.ID, 'promptBtn').click()
alert = Alert(driver)
alert.send_keys('Test User')
alert.accept()
```

#### Working with Modals
```python
# Open modal
driver.find_element(By.ID, 'openModalBtn').click()

# Wait for modal to be visible
wait.until(EC.visibility_of_element_located((By.ID, 'myModal')))

# Interact with modal
driver.find_element(By.ID, 'modalInput').send_keys('Test data')
driver.find_element(By.ID, 'modalSubmitBtn').click()

# Close modal
driver.find_element(By.ID, 'closeModal').click()
```

#### Table Data Extraction
```python
# Get all table rows
rows = driver.find_elements(By.CSS_SELECTOR, '#usersTable tbody tr')

# Extract data from specific row
row = driver.find_element(By.CSS_SELECTOR, 'tr[data-id="1"]')
cells = row.find_elements(By.TAG_NAME, 'td')
name = cells[1].text
email = cells[2].text

# Click edit button for specific row
driver.find_element(By.CSS_SELECTOR, 'button[data-row="1"]').click()
```

#### Drag and Drop
```python
from selenium.webdriver.common.action_chains import ActionChains

# Drag and drop
source = driver.find_element(By.ID, 'drag1')
target = driver.find_element(By.ID, 'dropZone')

actions = ActionChains(driver)
actions.drag_and_drop(source, target).perform()
```

#### Hover Actions
```python
from selenium.webdriver.common.action_chains import ActionChains

# Hover over element
element = driver.find_element(By.ID, 'hover1')
ActionChains(driver).move_to_element(element).perform()

# Hover to reveal dropdown
trigger = driver.find_element(By.ID, 'dropdownTrigger')
ActionChains(driver).move_to_element(trigger).perform()
driver.find_element(By.ID, 'menu-option1').click()
```

#### Working with iFrames
```python
# Switch to iframe
iframe = driver.find_element(By.ID, 'testFrame')
driver.switch_to.frame(iframe)

# Interact with iframe content
driver.find_element(By.ID, 'frameInput').send_keys('Test in iframe')
driver.find_element(By.ID, 'frameButton').click()

# Switch back to main content
driver.switch_to.default_content()
```

#### Multiple Windows
```python
# Store original window handle
original_window = driver.current_window_handle

# Open new tab/window
driver.find_element(By.ID, 'openNewTab').click()

# Wait for new window and switch to it
wait.until(lambda d: len(d.window_handles) > 1)
for window_handle in driver.window_handles:
    if window_handle != original_window:
        driver.switch_to.window(window_handle)
        break

# Perform actions on new window
# ...

# Close and switch back
driver.close()
driver.switch_to.window(original_window)
```

## 🎨 Features

### Built-in Hints
### Built-in Hints
- Each page includes automation tips and best practices
- Selector hints displayed under each element (IDs, classes, attributes)
- Visual feedback for all interactions
- Console logs with automation tips

### Responsive Design
- Works on desktop and mobile browsers
- Adapts to different screen sizes
- Clean, modern interface

## 🧪 Test Scenarios to Practice

### Forms Page
1. Fill out complete form with all fields
2. Test form validation (required fields)
3. Handle multi-select dropdowns
4. Upload files
5. Reset form functionality

### Dynamic Content Page
1. Wait for delayed content to load
2. Handle show/hide elements
3. Add and remove list items dynamically
4. Wait for progress bar completion
5. Monitor countdown timers
6. Verify text updates

### Interactions Page
1. Accept/dismiss JavaScript alerts
2. Handle confirm dialogs
3. Enter text in prompts
4. Open and interact with modals
5. Extract data from tables
6. Click row-specific buttons

### Advanced Page
1. Perform drag and drop operations
2. Hover over elements to reveal tooltips
3. Navigate hover dropdown menus
4. Switch to iframes and interact
5. Handle multiple windows/tabs
6. Test enabled/disabled button states
7. Scroll and load infinite content

---

**Happy Testing! 🚀**

Made with ❤️ for automation testing practice

## 💡 Tips for Automation

### Best Practices
1. **Use Stable Selectors**: Prefer IDs and data-testid attributes
2. **Implement Explicit Waits**: Don't use sleep/delays, wait for conditions
3. **Handle Dynamic Content**: Wait for elements to be visible/clickable
4. **Isolate Tests**: Each test should be independent
5. **Clean Up**: Close windows/tabs opened during tests
6. **Validate Results**: Always verify expected outcomes

### Common Pitfalls to Avoid
- ❌ Using implicit waits everywhere
- ❌ Not handling alerts/popups
- ❌ Forgetting to switch back from iframes
- ❌ Not closing extra windows/tabs
- ❌ Using fragile CSS selectors
- ❌ Not waiting for dynamic content

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **Vanilla JavaScript**: No frameworks needed
- **Responsive Design**: Works on all devices

## 📖 Additional Resources

### Playwright Documentation
- [Playwright Docs](https://playwright.dev/)
- [Locators](https://playwright.dev/docs/locators)
- [Auto-waiting](https://playwright.dev/docs/actionability)

### Selenium Documentation
- [Selenium Python Docs](https://selenium-python.readthedocs.io/)
- [Selenium Java Docs](https://www.selenium.dev/documentation/)
- [WebDriver API](https://www.selenium.dev/documentation/webdriver/)

## 🤝 Contributing

Feel free to extend this practice site with more scenarios:
- AJAX requests
- File downloads
- Canvas interactions
- Local storage
- Cookies manipulation
- WebSockets
- Geolocation
- And more!

## 📝 License

This project is for educational purposes. Feel free to use and modify as needed for automation practice.

## 🎓 Learning Path

### Beginner (Start Here!)
1. **Homepage** - Familiarize yourself with the structure
2. **Forms Page** - Practice basic form interactions
3. **Interactions Page (Alerts)** - Learn to handle dialogs

### Intermediate
4. **Dynamic Content Page** - Master wait strategies
5. **Interactions Page (Modals & Tables)** - Complex interactions

### Advanced
6. **Advanced Page (Drag & Drop)** - Mouse interactions
7. **Advanced Page (Hover)** - Hover and dropdown menus
8. **Advanced Page (iFrames)** - Frame switching
9. **Advanced Page (Windows)** - Multiple window management
10. **Advanced Page (Complex)** - Edge cases and infinite scroll

## 🎨 Features

### Navigation
- Clean homepage with practice category cards
- Top navigation bar on every page
- Easy navigation between sections
- Difficulty indicators for each section

### Built-in Hints
