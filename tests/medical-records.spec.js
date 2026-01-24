import { test, expect } from '@playwright/test';

test.describe('환자 의료 기록 애플리케이션', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('초기 상태가 올바르게 표시되어야 함', async ({ page }) => {
    // 페이지 제목 확인
    await expect(page.locator('h1')).toHaveText('환자 의료 기록');

    // Check that select dropdown exists and has default option selected
    const selectElement = page.getByTestId('patient-select');
    await expect(selectElement).toBeVisible();
    await expect(selectElement).toHaveValue('');
    
    // "환자 선택"이 선택된 옵션인지 확인
    const selectedOption = selectElement.locator('option:checked');
    await expect(selectedOption).toHaveText('환자 선택');
    
    // 옵션이 disabled 상태인지 확인
    await expect(selectedOption).toHaveAttribute('disabled', '');

    // 조회 버튼이 존재하는지 확인
    await expect(page.getByTestId('show-button')).toBeVisible();

    // 초기에는 기록 테이블이 보이지 않는지 확인
    await expect(page.getByTestId('records-container')).not.toBeVisible();
    await expect(page.getByTestId('next-button')).not.toBeVisible();
  });

  test('드롭다운에 3명의 환자 옵션이 있어야 함', async ({ page }) => {
    const selectElement = page.getByTestId('patient-select');
    const options = selectElement.locator('option');
    
    // 총 4개의 옵션이 있어야 함 (환자 선택 + 3명의 환자)
    await expect(options).toHaveCount(4);
    
    // Check patient names
    await expect(options.nth(1)).toHaveText('John Doe');
    await expect(options.nth(2)).toHaveText('Jane Smith');
    await expect(options.nth(3)).toHaveText('Bob Johnson');
  });

  test('should show alert when clicking Show without selecting a patient', async ({ page }) => {
    // 클릭하기 전에 dialog 핸들러 설정
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('환자를 선택해주세요');
      await dialog.accept();
    });

    // 환자를 선택하지 않고 조회 버튼 클릭
    await page.getByTestId('show-button').click();
    
    // 기록이 여전히 보이지 않는지 확인
    await expect(page.getByTestId('records-container')).not.toBeVisible();
  });

  test('환자를 선택하고 조회 버튼을 클릭하면 환자 기록이 표시되어야 함', async ({ page }) => {
    // Select first patient
    await page.getByTestId('patient-select').selectOption('John Doe');
    
    // Click Show button
    await page.getByTestId('show-button').click();

    // Verify records container is now visible
    await expect(page.getByTestId('records-container')).toBeVisible();
    
    // Verify table is visible
    const table = page.getByTestId('patient-table');
    await expect(table).toBeVisible();

    // Verify table headers
    const headers = table.locator('th');
    await expect(headers).toHaveCount(8);
    await expect(headers.nth(0)).toHaveText('ID');
    await expect(headers.nth(1)).toHaveText('Name');
    await expect(headers.nth(2)).toHaveText('Age');
    await expect(headers.nth(3)).toHaveText('Gender');
    await expect(headers.nth(4)).toHaveText('Diagnosis');
    await expect(headers.nth(5)).toHaveText('Doctor');
    await expect(headers.nth(6)).toHaveText('Date');
    await expect(headers.nth(7)).toHaveText('Prescription');

    // 환자 데이터 확인
    const cells = table.locator('tbody td');
    await expect(cells.nth(0)).toHaveText('1');
    await expect(cells.nth(1)).toHaveText('John Doe');
    await expect(cells.nth(2)).toHaveText('45');
    await expect(cells.nth(3)).toHaveText('Male');
    await expect(cells.nth(4)).toHaveText('Hypertension');
    await expect(cells.nth(5)).toHaveText('Dr. Smith');
    await expect(cells.nth(6)).toHaveText('2024-01-15');
    await expect(cells.nth(7)).toHaveText('Lisinopril 10mg');

    // 다음 버튼이 보이는지 확인
    await expect(page.getByTestId('next-button')).toBeVisible();
  });

  test('다음 버튼을 클릭하면 다음 환자로 이동해야 함', async ({ page }) => {
    // 첫 번째 환자 선택 (John Doe)
    await page.getByTestId('patient-select').selectOption('John Doe');
    await page.getByTestId('show-button').click();

    // 첫 번째 환자가 표시되는지 확인
    const table = page.getByTestId('patient-table');
    let cells = table.locator('tbody td');
    await expect(cells.nth(1)).toHaveText('John Doe');

    // 다음 버튼 클릭
    await page.getByTestId('next-button').click();

    // 두 번째 환자(Jane Smith)가 표시되는지 확인
    cells = table.locator('tbody td');
    await expect(cells.nth(0)).toHaveText('2');
    await expect(cells.nth(1)).toHaveText('Jane Smith');
    await expect(cells.nth(2)).toHaveText('32');
    await expect(cells.nth(3)).toHaveText('Female');
    await expect(cells.nth(4)).toHaveText('Diabetes Type 2');
    await expect(cells.nth(5)).toHaveText('Dr. Johnson');
    await expect(cells.nth(6)).toHaveText('2024-01-20');
    await expect(cells.nth(7)).toHaveText('Metformin 500mg');
  });

  test('마지막 환자에서 다음 버튼 클릭 시 첫 환자로 순환해야 함', async ({ page }) => {
    // 세 번째 환자 선택 (Bob Johnson)
    await page.getByTestId('patient-select').selectOption('Bob Johnson');
    await page.getByTestId('show-button').click();

    // 세 번째 환자가 표시되는지 확인
    const table = page.getByTestId('patient-table');
    let cells = table.locator('tbody td');
    await expect(cells.nth(1)).toHaveText('Bob Johnson');

    // 다음 버튼 클릭하여 첫 환자로 순환
    await page.getByTestId('next-button').click();

    // 첫 번째 환자(John Doe)가 표시되는지 확인
    cells = table.locator('tbody td');
    await expect(cells.nth(0)).toHaveText('1');
    await expect(cells.nth(1)).toHaveText('John Doe');
    await expect(cells.nth(4)).toHaveText('Hypertension');
  });

  test('모든 환자를 순서대로 탐색할 수 있어야 함', async ({ page }) => {
    // 첫 번째 환자 선택
    await page.getByTestId('patient-select').selectOption('John Doe');
    await page.getByTestId('show-button').click();

    const table = page.getByTestId('patient-table');
    
    // 환자 1 확인
    let cells = table.locator('tbody td');
    await expect(cells.nth(1)).toHaveText('John Doe');

    // 다음 -> 환자 2
    await page.getByTestId('next-button').click();
    cells = table.locator('tbody td');
    await expect(cells.nth(1)).toHaveText('Jane Smith');

    // 다음 -> 환자 3
    await page.getByTestId('next-button').click();
    cells = table.locator('tbody td');
    await expect(cells.nth(1)).toHaveText('Bob Johnson');

    // 다음 -> 환자 1로 돌아가기
    await page.getByTestId('next-button').click();
    cells = table.locator('tbody td');
    await expect(cells.nth(1)).toHaveText('John Doe');
  });

  test('should display different patients when selecting different options', async ({ page }) => {
    const table = page.getByTestId('patient-table');

    // Jane Smith 선택 및 조회
    await page.getByTestId('patient-select').selectOption('Jane Smith');
    await page.getByTestId('show-button').click();
    
    let cells = table.locator('tbody td');
    await expect(cells.nth(1)).toHaveText('Jane Smith');
    await expect(cells.nth(4)).toHaveText('Diabetes Type 2');
  });

  test('모든 환자에 대해 테이블 구조가 유지되어야 함', async ({ page }) => {
    // 첫 번째 환자 선택
    await page.getByTestId('patient-select').selectOption('John Doe');
    await page.getByTestId('show-button').click();

    // 모든 환자를 확인하기 위해 다음 버튼 클릭
    for (let i = 0; i < 3; i++) {
      const table = page.getByTestId('patient-table');
      const rows = table.locator('tbody tr');
      
      // 항상 정확히 1개의 데이터 행이 있어야 함
      await expect(rows).toHaveCount(1);
      
      // 항상 8개의 셀이 있어야 함
      const cells = table.locator('tbody td');
      await expect(cells).toHaveCount(8);
      
      if (i < 2) {
        await page.getByTestId('next-button').click();
      }
    }
  });

});
