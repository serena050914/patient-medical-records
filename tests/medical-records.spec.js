import { test, expect } from '@playwright/test';

test.describe('환자 의료 기록 애플리케이션', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('초기 상태가 올바르게 표시되어야 함', async ({ page }) => {
    // 페이지 제목 확인
    await expect(page.locator('h1')).toHaveText('Patient Medical Records');

    // 드롭다운이 존재하고 기본값이 선택되어 있는지 확인
    const selectElement = page.getByTestId('patient-name');
    await expect(selectElement).toBeVisible();
    
    // "Select Patient"가 선택된 옵션인지 확인
    const selectedOption = selectElement.locator('option:checked');
    await expect(selectedOption).toHaveText('Select Patient');
    await expect(selectedOption).toHaveAttribute('disabled', '');

    // Show 버튼이 존재하는지 확인
    await expect(page.getByTestId('show')).toBeVisible();

    // 초기에는 Records가 빈 데이터로 표시되는지 확인
    await expect(page.getByTestId('patient-profile')).toBeVisible();
    await expect(page.locator('#patient-name')).toHaveText('Patient Name');
    await expect(page.locator('#patient-dob')).toContainText('Patient DOB');
    await expect(page.locator('#patient-height')).toContainText('Patient Height');
    
    // Next 버튼이 존재하는지 확인
    await expect(page.getByTestId('next-btn')).toBeVisible();
  });

  test('드롭다운에 3명의 환자 옵션이 있어야 함', async ({ page }) => {
    const selectElement = page.getByTestId('patient-name');
    const options = selectElement.locator('option');
    
    // 총 4개의 옵션이 있어야 함 (Select Patient + 3명의 환자)
    await expect(options).toHaveCount(4);
    
    // 환자 이름 확인
    await expect(options.nth(1)).toHaveText('John Oliver');
    await expect(options.nth(2)).toHaveText('Bob Martin');
    await expect(options.nth(3)).toHaveText('Alice Williams');
  });

  test('환자를 선택하지 않고 Show 버튼을 클릭하면 alert이 표시되어야 함', async ({ page }) => {
    // 클릭하기 전에 dialog 핸들러 설정
    page.once('dialog', async dialog => {
      expect(dialog.message()).toBe('Please select a patient name');
      await dialog.accept();
    });

    // 환자를 선택하지 않고 Show 버튼 클릭
    await page.getByTestId('show').click();
    
    // 기록이 여전히 빈 상태인지 확인
    await expect(page.locator('#patient-name')).toHaveText('Patient Name');
    });

    // Click Show button without selecting a patient
    await page.getByTestId('show-button').click();
    
    // Verify records are still not visible
    await expect(page.getByTestId('records-container')).not.toBeVisible();
  });

  test('환자를 선택하고 Show 버튼을 클릭하면 환자 정보가 표시되어야 함', async ({ page }) => {
    // 첫 번째 환자 선택
    await page.getByTestId('patient-name').selectOption('1');
    
    // Show 버튼 클릭
    await page.getByTestId('show').click();

    // 환자 프로필이 표시되는지 확인
    await expect(page.locator('#patient-name')).toHaveText('John Oliver');
    await expect(page.locator('#patient-dob')).toContainText('12-12-1993');
    await expect(page.locator('#patient-height')).toContainText('6.1ft');

    // 테이블에 의료 기록이 표시되는지 확인
    const table = page.getByTestId('patient-table');
    const rows = table.locator('tr');
    
    // John Oliver는 2개의 의료 기록이 있음
    await expect(rows).toHaveCount(2);
    
    // 첫 번째 기록 확인
    const firstRow = rows.first();
    await expect(firstRow.locator('td').nth(0)).toHaveText('1'); // SL
    await expect(firstRow.locator('td').nth(1)).toHaveText('12-10-2019'); // Date
    await expect(firstRow.locator('td').nth(2)).toHaveText('Viral Infection'); // Diagnosis
    await expect(firstRow.locator('td').nth(3)).toHaveText('85.3kg'); // Weight
    await expect(firstRow.locator('td').nth(4)).toHaveText('Dr. Alok Kumar'); // Doctor
  });

  test('Next 버튼을 클릭하면 다음 환자로 이동해야 함', async ({ page }) => {
    // 첫 번째 환자 선택 (John Oliver)
    await page.getByTestId('patient-name').selectOption('1');
    await page.getByTestId('show').click();

    // 첫 번째 환자가 표시되는지 확인
    await expect(page.locator('#patient-name')).toHaveText('John Oliver');

    // Next 버튼 클릭
    await page.getByTestId('next-button').click();

    // 두 번째 환자(Jane Smith)가 표시되는지 확인
    cells = table.locator('tbody td');
    await expect(cells.nth(0)).toHaveText('2');
    await expect(cells.nth(1)).toHaveText('Jane Smith');
    await expect(cells.nth(2)).toHaveText('32');
    await expect(cells.nth(3)).toHaveText('Female');
    await expect(cells.nth(4)).toHaveText('Diabetes Type 2');
    await page.getByTestId('next-btn').click();

    // 두 번째 환자(Bob Martin)가 표시되는지 확인
    await expect(page.locator('#patient-name')).toHaveText('Bob Martin');
    await expect(page.locator('#patient-dob')).toContainText('02-03-1989');
    await expect(page.locator('#patient-height')).toContainText('5.9ft');
    
    // Bob Martin의 의료 기록 확인
    const table = page.getByTestId('patient-table');
    const rows = table.locator('tr');
    await expect(rows).toHaveCount(2);
    
    const firstRow = rows.first();
    await expect(firstRow.locator('td').nth(2)).toHaveText('Fever');
  });

  test('마지막 환자에서 Next 버튼 클릭 시 첫 환자로 순환해야 함', async ({ page }) => {
    // 세 번째 환자 선택 (Alice Williams)
    await page.getByTestId('patient-name').selectOption('3');
    await page.getByTestId('show').click();

    // 세 번째 환자가 표시되는지 확인
    await expect(page.locator('#patient-name')).toHaveText('Alice Williams');

    // Next 버튼 클릭하여 첫 환자로 순환
    await page.getByTestId('next-btn').click();

    // 첫 번째 환자(John Oliver)가 표시되는지 확인
    await expect(page.locator('#patient-name')).toHaveText('John Oliver');
    await expect(page.locator('#patient-dob')).toContainText('12-12-1993');
  });

  test('모든 환자를 순서대로 탐색할 수 있어야 함', async ({ page }) => {
    // 첫 번째 환자 선택
    await page.getByTestId('patient-name').selectOption('1');
    await page.getByTestId('show').click();

    // 환자 1 확인
    await expect(page.locator('#patient-name')).toHaveText('John Oliver');

    // Next -> 환자 2
    await page.getByTestId('next-btn').click();
    await expect(page.locator('#patient-name')).toHaveText('Bob Martin');

    // Next -> 환자 3
    await page.getByTestId('next-btn').click();
    await expect(page.locator('#patient-name')).toHaveText('Alice Williams');

    // Next -> 환자 1로 돌아가기
    await page.getByTestId('next-btn').click();
    await expect(page.locator('#patient-name')).toHaveText('John Oliver');
  });

  test('다른 환자를 선택하면 해당 환자의 정보가 표시되어야 함', async ({ page }) => {
    // Bob Martin 선택 및 조회
    await page.getByTestId('patient-name').selectOption('2');
    await page.getByTestId('show').click();
    
    await expect(page.locator('#patient-name')).toHaveText('Bob Martin');
    await expect(page.locator('#patient-dob')).toContainText('02-03-1989');
    
    // Bob Martin의 의료 기록 확인
    const table = page.getByTestId('patient-table');
    const rows = table.locator('tr');
    const firstRow = rows.first();
    await expect(firstRow.locator('td').nth(2)).toHaveText('Fever');
  });

  test('각 환자의 의료 기록이 올바르게 표시되어야 함', async ({ page }) => {
    // Alice Williams 선택
    await page.getByTestId('patient-name').selectOption('3');
    await page.getByTestId('show').click();

    // Alice Williams의 의료 기록 확인
    const table = page.getByTestId('patient-table');
    const rows = table.locator('tr');
    
    // 2개의 기록이 있어야 함
    await expect(rows).toHaveCount(2);
    
    // 첫 번째 기록
    const firstRow = rows.first();
    await expect(firstRow.locator('td').nth(0)).toHaveText('1');
    await expect(firstRow.locator('td').nth(1)).toHaveText('08-12-2019');
    await expect(firstRow.locator('td').nth(2)).toHaveText('Migraine');
    await expect(firstRow.locator('td').nth(3)).toHaveText('62.3kg');
    await expect(firstRow.locator('td').nth(4)).toHaveText('Dr. Sarah Johnson');
    
    // 두 번째 기록
    const secondRow = rows.nth(1);
    await expect(secondRow.locator('td').nth(0)).toHaveText('2');
    await expect(secondRow.locator('td').nth(1)).toHaveText('20-10-2019');
    await expect(secondRow.locator('td').nth(2)).toHaveText('Allergy');
  });

});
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
