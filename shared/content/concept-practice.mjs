import { examInputExamples } from "./procedures.mjs";

const example = (title, task, tables, hint, answer) => ({
  title,
  requirements: [task],
  tables,
  hint,
  answer,
});

const procedure = (definition, calls) => `BEGIN TRAN;
GO
CREATE OR ALTER PROC ${definition}
GO
${calls}
ROLLBACK;`;

export const conceptPracticeExamples = {
  foundation: [
    example(
      "응시자 명단에서 필요한 열 고르기",
      "exam에서 성명, 학번, 영어 점수만 선택해 최대 다섯 행을 조회하세요.",
      ["exam"],
      [
        "SELECT 바로 뒤에 TOP을 두어 가져올 행 수를 제한하세요.",
        "이어서 성명, 학번, 영어 열을 쉼표로 나열하고 FROM에 exam을 지정하세요.",
      ],
    ),
    example(
      "학생 명부에서 번호와 이름 확인하기",
      "Students에서 학생 번호(StudentID)와 이름(Name)만 선택해 학생 번호 순으로 조회하세요.",
      ["Students"],
      [
        "SELECT에 StudentID와 Name을 나열하고 FROM에 Students를 지정하세요.",
        "마지막 ORDER BY에는 StudentID를 두어 번호가 작은 학생부터 정렬하세요.",
      ],
      "SELECT StudentID, Name\nFROM dbo.Students\nORDER BY StudentID;",
    ),
  ],
  create: [
    example(
      "연습 노트용 임시 테이블 만들기",
      "번호를 정수 기본 키로, 제목을 최대 100자리 유니코드 문자열로 선언한 임시 테이블 #PracticeNotes를 만들고 조회하세요.",
      [],
      [
        "CREATE TABLE 다음에 #으로 시작하는 테이블 이름을 쓰고, 괄호 안에 두 열을 정의하세요.",
        "번호의 INT 뒤에는 PRIMARY KEY를, 제목의 NVARCHAR 길이 뒤에는 NOT NULL을 붙이세요.",
        "별도 SELECT의 FROM에 만든 임시 테이블을 지정해 열 구성을 확인하세요.",
      ],
      "CREATE TABLE #PracticeNotes (번호 INT PRIMARY KEY, 제목 NVARCHAR(100) NOT NULL);\nSELECT 번호, 제목 FROM #PracticeNotes;",
    ),
    example(
      "강좌 신청 목록의 구조 만들기",
      "임시 테이블 #PracticeRequests를 만들고 신청번호는 정수 기본 키, 강좌명은 필수 유니코드 문자열, 메모는 NULL을 허용하는 유니코드 문자열로 선언하세요. 한 행을 넣어 확인하세요.",
      [],
      [
        "CREATE TABLE의 열 목록에서 신청번호에는 INT와 PRIMARY KEY를, 문자열 열에는 NVARCHAR를 지정하세요.",
        "필수인 강좌명에는 NOT NULL을 적고, 메모에는 NULL을 허용하세요.",
        "INSERT에는 신청번호와 강좌명 열만 나열하고 VALUES에 같은 순서로 값을 넣으세요. 마지막 SELECT로 메모도 함께 확인하세요.",
      ],
      "CREATE TABLE #PracticeRequests (신청번호 INT PRIMARY KEY, 강좌명 NVARCHAR(50) NOT NULL, 메모 NVARCHAR(100) NULL);\nINSERT #PracticeRequests (신청번호, 강좌명) VALUES (1, N'데이터베이스');\nSELECT * FROM #PracticeRequests;",
    ),
  ],
  alter: [
    example(
      "임시 명단에 부서 열 추가하기",
      "이름만 있는 임시 테이블 #PracticeNames를 생성한 뒤, ALTER TABLE로 최대 20자리 유니코드 문자열 부서 열을 추가하고 조회하세요.",
      [],
      [
        "CREATE TABLE로 이름 열 하나를 만든 뒤, 새 문장에서 같은 임시 테이블을 ALTER TABLE 대상으로 지정하세요.",
        "ADD 다음에 부서 열 이름과 NVARCHAR 자료형을 적고, SELECT로 두 열이 생겼는지 확인하세요.",
      ],
      "CREATE TABLE #PracticeNames (이름 NVARCHAR(10));\nALTER TABLE #PracticeNames ADD 부서 NVARCHAR(20);\nSELECT * FROM #PracticeNames;",
    ),
    example(
      "제목 길이를 늘리고 메모 열 없애기",
      "제목 NVARCHAR(20)과 메모 NVARCHAR(50) 열을 가진 임시 테이블 #PracticeTitles를 만든 뒤, 제목을 NVARCHAR(60)으로 넓히고 메모 열을 삭제하세요.",
      [],
      [
        "CREATE TABLE의 괄호 안에 제목과 메모 열을 정의하세요.",
        "첫 ALTER TABLE의 ALTER COLUMN에 제목의 새 길이와 NULL 허용 여부를 적으세요.",
        "두 번째 ALTER TABLE에서는 DROP COLUMN으로 메모를 제거한 후 SELECT로 결과 구조를 확인하세요.",
      ],
      "CREATE TABLE #PracticeTitles (제목 NVARCHAR(20) NOT NULL, 메모 NVARCHAR(50));\nALTER TABLE #PracticeTitles ALTER COLUMN 제목 NVARCHAR(60) NOT NULL;\nALTER TABLE #PracticeTitles DROP COLUMN 메모;\nSELECT * FROM #PracticeTitles;",
    ),
  ],
  length: [
    example(
      "컵라면 제품명의 최대·최소 길이",
      "LEN과 집계 함수를 써서 컵라면 제품명의 가장 긴 길이와 가장 짧은 길이를 한 행으로 조회하세요.",
      ["컵라면"],
      [
        "SELECT에 LEN으로 계산한 제품명 길이를 두 번 사용하세요. 하나는 MAX로, 다른 하나는 MIN으로 감싸세요.",
        "두 집계에 각각 별칭을 붙이고 FROM에 컵라면을 지정하세요. 테이블 전체를 한 그룹으로 집계하면 한 행이 나옵니다.",
      ],
    ),
    example(
      "상품 이름을 긴 순서로 정렬하기",
      "상품 이름과 이름 길이를 조회하세요. 이름이 긴 상품부터, 길이가 같으면 상품 번호가 작은 것부터 표시하세요.",
      ["Products"],
      [
        "SELECT에서 Name과 LEN으로 계산한 이름 길이를 꺼내고, 길이에 별칭을 붙이세요. FROM에는 Products를 쓰세요.",
        "ORDER BY에서 길이 별칭을 내림차순으로, ProductID를 오름차순으로 지정하세요.",
      ],
      "SELECT Name, LEN(Name) AS 이름길이\nFROM dbo.Products\nORDER BY 이름길이 DESC, ProductID;",
    ),
  ],
  types: [
    example(
      "한글 문자열의 고정 길이와 가변 길이",
      "N'진라면'의 글자 수를 구하고, NCHAR(16)과 NVARCHAR(16)으로 바꿨을 때의 저장 바이트 수를 비교하세요.",
      [],
      [
        "SELECT에 테이블 없이 세 개의 계산식을 나란히 작성하세요. 첫 번째 식은 유니코드 문자열의 LEN입니다.",
        "나머지 두 식에서는 CAST로 각각 NCHAR(16), NVARCHAR(16)으로 변환한 결과를 DATALENGTH로 감싸세요.",
      ],
    ),
    example(
      "영문 코드에 적용되는 공백 채움 비교하기",
      "'SQL'을 각각 CHAR(8)과 VARCHAR(8)로 변환한 뒤 DATALENGTH로 실제 바이트 수를 비교하세요.",
      [],
      [
        "SELECT 안에서 같은 문자열을 CAST로 CHAR와 VARCHAR 두 가지로 변환하세요. 길이는 동일하게 지정하세요.",
        "각 변환을 DATALENGTH로 감싸고 고정 길이와 가변 길이를 구분할 별칭을 붙이세요.",
      ],
      "SELECT DATALENGTH(CAST('SQL' AS CHAR(8))) AS 고정바이트,\n       DATALENGTH(CAST('SQL' AS VARCHAR(8))) AS 가변바이트;",
    ),
  ],
  insert: [
    example(
      "제품명과 가격만 입력하기",
      "행을 하나 추가할 때 제품명과 가격만 명시하세요. 연습용 컵우동을 1,200원으로 넣고 조회한 후 롤백하세요.",
      ["컵라면"],
      [
        "BEGIN TRAN으로 시작한 뒤, 컵라면에 대한 INSERT의 열 목록에 제품명과 가격만 쓰세요.",
        "VALUES에 유니코드 제품명과 숫자 가격을 열 목록과 같은 순서로 넣으세요.",
        "SELECT의 WHERE에서 방금 넣은 제품명을 찾아 확인하고, 같은 실행의 마지막에 ROLLBACK을 적으세요.",
      ],
      "BEGIN TRAN;\nINSERT dbo.컵라면 (제품명, 가격) VALUES (N'예제컵우동', 1200);\nSELECT * FROM dbo.컵라면 WHERE 제품명 = N'예제컵우동';\nROLLBACK;",
    ),
    example(
      "제조사와 칼로리를 함께 입력하기",
      "제조사ID가 2이고 칼로리가 480인 연습용 볶음면을 1,600원으로 추가하세요. 삽입한 행을 조회한 후 롤백하세요.",
      ["컵라면", "제조사"],
      [
        "BEGIN TRAN 다음에 컵라면을 INSERT 대상으로 지정하고 제품명, 가격, 제조사ID, 칼로리를 열 목록에 나열하세요.",
        "VALUES를 그 순서대로 채우세요. 제조사ID에는 제조사 테이블에 있는 번호를 사용하세요.",
        "SELECT에서 제품명으로 추가한 행을 찾아 확인하고 ROLLBACK으로 삽입을 되돌리세요.",
      ],
      "BEGIN TRAN;\nINSERT dbo.컵라면 (제품명, 가격, 제조사ID, 칼로리) VALUES (N'예제볶음면', 1600, 2, 480);\nSELECT * FROM dbo.컵라면 WHERE 제품명 = N'예제볶음면';\nROLLBACK;",
    ),
  ],
  update: [
    example(
      "진라면의 가격만 수정하기",
      "진라면 가격을 1,800원으로 바꾸고 수정한 행을 조회한 후 롤백하세요.",
      ["컵라면"],
      [
        "BEGIN TRAN을 적고 UPDATE에 컵라면을 지정하세요. SET에는 새 가격을, WHERE에는 진라면의 제품명 조건을 쓰세요.",
        "같은 제품명 조건으로 SELECT를 작성해 수정 후 값을 확인한 뒤 ROLLBACK을 실행하세요.",
      ],
    ),
    example(
      "상품 하나의 재고 더하기",
      "상품 번호가 1인 상품의 재고를 5개 늘리세요. 상품 이름과 변경된 재고를 확인한 뒤 롤백하세요.",
      ["Products"],
      [
        "BEGIN TRAN으로 묶고 Products를 UPDATE하세요. SET에는 현재 Stock에 5를 더한 식을 쓰고 WHERE는 ProductID로 제한하세요.",
        "SELECT에서 같은 ProductID의 Name과 Stock을 꺼낸 뒤 ROLLBACK으로 마무리하세요.",
      ],
      "BEGIN TRAN;\nUPDATE dbo.Products SET Stock = Stock + 5 WHERE ProductID = 1;\nSELECT Name, Stock FROM dbo.Products WHERE ProductID = 1;\nROLLBACK;",
    ),
  ],
  delete: [
    example(
      "특정 제품 행만 삭제하기",
      "DELETE와 WHERE를 사용해 진라면 행을 삭제하세요. 남은 컵라면을 조회한 후 롤백하세요.",
      ["컵라면"],
      [
        "BEGIN TRAN 뒤에 컵라면을 대상으로 DELETE를 쓰세요. WHERE에 제품명 조건을 넣어 삭제할 행을 한정하세요.",
        "같은 테이블을 SELECT해 남은 행을 확인하고 마지막에 ROLLBACK을 적으세요.",
      ],
    ),
    example(
      "행 삭제와 테이블 삭제의 결과 비교",
      "임시 테이블 #PracticeDelete에 행을 넣고 DELETE한 뒤 행 수를 조회하세요. DROP TABLE 후에는 OBJECT_ID로 테이블이 남아 있는지 확인하세요.",
      [],
      [
        "CREATE TABLE과 INSERT로 확인할 임시 테이블과 행을 준비하세요.",
        "DELETE로 행을 비우고, 아직 남아 있는 임시 테이블을 FROM에 지정해 COUNT(*)를 조회하세요.",
        "그 뒤 DROP TABLE을 실행하고, SELECT에서 OBJECT_ID에 tempdb의 임시 테이블 이름을 넘겨 확인하세요.",
      ],
      "CREATE TABLE #PracticeDelete (번호 INT);\nINSERT #PracticeDelete VALUES (1);\nDELETE FROM #PracticeDelete;\nSELECT COUNT(*) AS 남은행 FROM #PracticeDelete;\nDROP TABLE #PracticeDelete;\nSELECT OBJECT_ID('tempdb..#PracticeDelete') AS 테이블ID;",
    ),
  ],
  transactions: [
    example(
      "취소하면 원래 가격으로 돌아오는지 확인",
      "임시 테이블에 가격 1,000원을 넣고 트랜잭션 안에서 1,500원으로 수정하세요. 롤백 전후의 가격을 각각 확인하세요.",
      [],
      [
        "CREATE TABLE과 INSERT로 초기 가격을 먼저 저장한 다음 BEGIN TRAN을 여세요.",
        "UPDATE의 SET으로 가격을 바꾸고 바로 SELECT해 변경된 값을 확인하세요.",
        "ROLLBACK 뒤에 같은 테이블을 다시 SELECT해 초기 가격이 돌아왔는지 확인하세요.",
      ],
      "CREATE TABLE #PracticePrice (가격 INT);\nINSERT #PracticePrice VALUES (1000);\nBEGIN TRAN;\nUPDATE #PracticePrice SET 가격 = 1500;\nSELECT 가격 AS 수정후 FROM #PracticePrice;\nROLLBACK;\nSELECT 가격 AS 롤백후 FROM #PracticePrice;",
    ),
    example(
      "커밋한 변경 확인하기",
      "임시 테이블에 재고 10개를 넣고 트랜잭션 안에서 12개로 수정하세요. COMMIT 후의 재고와 현재 열린 트랜잭션 수를 확인하세요.",
      [],
      [
        "트랜잭션 밖에서 임시 테이블을 만들고 초기 재고를 삽입하세요.",
        "BEGIN TRAN과 COMMIT 사이에 재고를 바꾸는 UPDATE를 작성하세요.",
        "커밋 뒤 SELECT에서 테이블의 재고와 현재 연결의 @@TRANCOUNT를 함께 확인하세요.",
      ],
      "CREATE TABLE #PracticeStock (재고 INT);\nINSERT #PracticeStock VALUES (10);\nBEGIN TRAN;\nUPDATE #PracticeStock SET 재고 = 12;\nCOMMIT;\nSELECT 재고, @@TRANCOUNT AS 열린트랜잭션 FROM #PracticeStock;",
    ),
  ],
  filter: [
    example(
      "이름과 가격으로 컵라면 골라내기",
      "제품명에 ‘라면’이 들어가고 가격이 1,000원 이상인 제품명과 가격 조합을 중복 없이 조회하고 가격 내림차순으로 정렬하세요.",
      ["컵라면"],
      [
        "SELECT에 DISTINCT를 붙여 제품명과 가격의 조합을 한 번씩만 표시하고 FROM에 컵라면을 쓰세요.",
        "WHERE에서 가격의 하한과 제품명 LIKE 검색을 AND로 연결하세요. ‘라면’ 앞뒤에 %를 두면 중간에 포함된 이름도 찾습니다.",
        "ORDER BY에는 가격을 내림차순으로 지정하세요.",
      ],
    ),
    example(
      "‘서’로 시작하는 고객 거주 도시",
      "도시가 ‘서’로 시작하는 고객의 도시 이름을 중복 없이 조회하고 도시 이름 순서로 정렬하세요.",
      ["Customers"],
      [
        "SELECT의 DISTINCT 뒤에 City만 쓰고 FROM에 Customers를 지정하세요.",
        "WHERE에서 City에 LIKE를 적용하세요. ‘서’로 시작하는 패턴이므로 %는 뒤에만 붙이세요.",
        "ORDER BY에서 City를 오름차순으로 정렬하세요.",
      ],
      "SELECT DISTINCT City\nFROM dbo.Customers\nWHERE City LIKE N'서%'\nORDER BY City;",
    ),
  ],
  group: [
    example(
      "제품이 세 개 이상인 제조사 집계",
      "제조사ID별 제품 수와 평균 가격을 구하세요. 제품이 3개 이상인 제조사만 제품 수 내림차순으로 표시하세요.",
      ["컵라면"],
      [
        "SELECT에 제조사ID, COUNT(*)로 센 제품 수, AVG로 계산한 평균 가격을 적고 FROM에 컵라면을 지정하세요. 가격은 평균을 내기 전에 소수형으로 바꾸면 소수점이 유지됩니다.",
        "GROUP BY에 제조사ID를 두고, HAVING에서 COUNT(*)가 3 이상인 묶음만 남기세요.",
        "ORDER BY에는 제품 수의 별칭을 사용해 내림차순으로 정렬하세요.",
      ],
    ),
    example(
      "두 건 이상인 주문 상태 집계",
      "주문 상태별 주문 수를 구하세요. 주문이 두 건 이상인 상태를 주문 수 내림차순으로 표시하고, 동률이면 상태 이름으로 정렬하세요.",
      ["Orders"],
      [
        "SELECT에는 Status와 COUNT(*)로 구한 주문 수를 쓰고 FROM에는 Orders를 지정하세요.",
        "GROUP BY에서 Status별로 묶고, HAVING에 주문이 두 건 이상인 묶음만 남기는 조건을 적으세요.",
        "ORDER BY에서 주문 수는 내림차순으로, 동률일 때의 Status는 오름차순으로 두세요.",
      ],
      "SELECT Status, COUNT(*) AS 주문수\nFROM dbo.Orders\nGROUP BY Status\nHAVING COUNT(*) >= 2\nORDER BY 주문수 DESC, Status;",
    ),
  ],
  substring: [
    example(
      "지원자 이름과 실습 코드의 일부 추출",
      "지원자 성명과 첫 글자를 보여 주세요. 주민등록번호 열의 실습용 숫자 코드를 문자열로 바꿔 세 번째 자리부터 두 자리도 추출하세요.",
      ["exam_emp"],
      [
        "SELECT에 성명과 LEFT로 잘라낸 첫 글자를 적으세요.",
        "실습 코드를 CAST로 문자열로 바꾼 뒤 SUBSTRING에 넘기세요. 시작 위치는 3, 길이는 2로 지정하고 FROM에 exam_emp를 쓰세요.",
      ],
    ),
    example(
      "우편번호 뒷자리만 보기",
      "우편번호를 기록한 지원자의 성명과 우편번호 마지막 세 글자를 조회하세요.",
      ["exam_emp"],
      [
        "SELECT에는 성명과 RIGHT로 우편번호의 끝에서 세 글자를 가져오는 식을 적으세요.",
        "FROM에 exam_emp를 지정하고 WHERE에서 우편번호가 있는 행만 IS NOT NULL로 남기세요.",
      ],
      "SELECT 성명, RIGHT(우편번호, 3) AS 우편번호뒷자리\nFROM dbo.exam_emp\nWHERE 우편번호 IS NOT NULL;",
    ),
  ],
  joins: [
    example(
      "제조사 미정인 라면까지 모두 표시",
      "컵라면과 제조사를 제조사ID로 연결해 제품명, 가격, 제조사명을 조회하세요. 제조사 정보가 없는 컵라면도 남기세요.",
      ["컵라면", "제조사"],
      [
        "SELECT에서 제품명과 가격은 컵라면 쪽에서, 제조사명은 제조사 쪽에서 가져오도록 별칭을 붙이세요.",
        "FROM의 왼쪽에 컵라면을 두고 제조사를 LEFT JOIN하세요. ON에는 양쪽 제조사ID가 같은 조건을 적으세요.",
      ],
    ),
    example(
      "주문에 고객 이름 붙이기",
      "주문과 고객을 INNER JOIN으로 연결하여 주문 번호와 고객 이름을 조회하세요. 주문 번호 순으로 표시하세요.",
      ["Orders", "Customers"],
      [
        "SELECT에 Orders의 OrderID와 Customers의 Name을 적으세요.",
        "FROM에 Orders를 두고 Customers를 INNER JOIN하세요. ON에서는 양쪽 CustomerID를 비교하세요.",
        "ORDER BY에는 Orders의 OrderID를 지정하세요.",
      ],
      "SELECT o.OrderID, c.Name\nFROM dbo.Orders AS o\nINNER JOIN dbo.Customers AS c ON c.CustomerID = o.CustomerID\nORDER BY o.OrderID;",
    ),
  ],
  subquery: [
    example(
      "가장 저렴한 컵라면 모두 찾기",
      "서브쿼리에서 컵라면의 최저 가격을 구한 뒤, 그 가격과 같은 모든 컵라면을 조회하세요.",
      ["컵라면"],
      [
        "바깥 SELECT의 FROM에 컵라면을 두고, WHERE에서는 각 행의 가격을 최저 가격과 비교하세요.",
        "비교할 값 자리에 컵라면 가격의 MIN을 구하는 SELECT를 괄호에 넣으세요. 같은 가격의 행이 모두 남도록 등호를 사용하세요.",
      ],
    ),
    example(
      "같은 분류의 평균보다 비싼 상품",
      "각 상품의 분류를 참조하는 상관 서브쿼리로 같은 분류의 평균 가격을 구하세요. 그 평균보다 비싼 상품의 이름과 가격을 조회하세요.",
      ["Products"],
      [
        "바깥 SELECT에서 Products의 Name과 Price를 꺼내고, Products에 별칭을 붙이세요.",
        "바깥 WHERE에서 Price를 괄호 안의 평균과 비교하세요. 안쪽 SELECT에는 별도의 Products 별칭을 쓰고, 안쪽 분류와 바깥 상품의 Category가 같은 행만 AVG로 집계하세요.",
      ],
      "SELECT p.Name, p.Price\nFROM dbo.Products AS p\nWHERE p.Price > (SELECT AVG(q.Price) FROM dbo.Products AS q WHERE q.Category = p.Category);",
    ),
  ],
  keys: [
    example(
      "수강 기록이 가리키는 학생과 강좌 찾기",
      "수강 기록의 StudentID와 CourseID를 각 부모 테이블의 키에 연결해 학생 이름, 강좌 제목, 점수를 조회하세요.",
      ["Students", "Courses", "Enrollments"],
      [
        "SELECT에서 이름은 Students, 강좌 제목은 Courses, 점수는 Enrollments에서 가져오세요.",
        "FROM에 Enrollments를 두고 학생 테이블을 StudentID로, 강좌 테이블을 CourseID로 각각 JOIN하세요.",
      ],
    ),
    example(
      "수강 기록의 기본 키와 외래 키 확인하기",
      "sys.key_constraints와 sys.foreign_keys에서 Enrollments의 기본 키 이름과 외래 키가 참조하는 테이블 이름을 각각 조회하세요.",
      ["Enrollments"],
      [
        "첫 SELECT의 FROM은 sys.key_constraints입니다. WHERE에서 parent_object_id를 Enrollments의 OBJECT_ID로 제한하고 기본 키 유형 PK를 고르세요.",
        "두 번째 SELECT는 sys.foreign_keys에서 같은 parent_object_id를 사용하세요. 참조 테이블 이름은 referenced_object_id를 OBJECT_NAME에 넘겨 구하세요.",
      ],
      "SELECT name AS 기본키 FROM sys.key_constraints\nWHERE parent_object_id = OBJECT_ID(N'dbo.Enrollments') AND type = 'PK';\nSELECT name AS 외래키, OBJECT_NAME(referenced_object_id) AS 참조테이블\nFROM sys.foreign_keys WHERE parent_object_id = OBJECT_ID(N'dbo.Enrollments');",
    ),
  ],
  copy: [
    example(
      "조건에 맞는 지원자를 새 테이블로 복사",
      "이름이 ‘희’로 끝나는 지원자의 수험번호와 성명을 SELECT INTO로 임시 테이블 #PracticeApplicants에 복사하고 확인하세요.",
      ["exam_emp"],
      [
        "SELECT에 수험번호와 성명을 나열하고 FROM 앞의 INTO에 새 임시 테이블 이름을 적으세요.",
        "FROM은 exam_emp로 지정하고 WHERE의 LIKE 패턴에서 ‘희’ 앞에 %를 붙이세요.",
        "복사한 행은 새 임시 테이블을 대상으로 별도 SELECT해 확인하세요.",
      ],
      "SELECT 수험번호, 성명 INTO #PracticeApplicants\nFROM dbo.exam_emp WHERE 성명 LIKE N'%희';\nSELECT * FROM #PracticeApplicants;",
    ),
    example(
      "이미 만든 테이블에 강좌 목록 추가",
      "임시 테이블 #PracticeCourses를 먼저 만든 뒤, INSERT SELECT로 3학점 이상인 강좌 번호와 강좌명을 복사하세요.",
      ["Courses"],
      [
        "CREATE TABLE로 강좌 번호와 제목을 담을 임시 테이블을 먼저 만드세요.",
        "INSERT 뒤에 대상 테이블과 열 순서를 적고, Courses에서 같은 순서의 열을 꺼내는 SELECT를 이어 쓰세요.",
        "그 SELECT의 WHERE에서 Credits를 제한한 뒤, 복사된 임시 테이블을 조회하세요.",
      ],
      "CREATE TABLE #PracticeCourses (CourseID INT, Title NVARCHAR(50));\nINSERT #PracticeCourses (CourseID, Title)\nSELECT CourseID, Title FROM dbo.Courses WHERE Credits >= 3;\nSELECT * FROM #PracticeCourses;",
    ),
  ],
  duplicates: [
    example(
      "동명이인과 지정된 이름 찾기",
      "응시 명단에서 두 번 이상 나오는 이름과 인원수를 구하세요. 별도 조회에서는 IN을 써서 김진희와 전현희의 응시 기록을 찾아보세요.",
      ["exam"],
      [
        "첫 SELECT에서 성명과 COUNT(*)를 가져오세요. exam을 성명으로 GROUP BY한 뒤 HAVING에서 두 번 이상인 묶음만 남기세요.",
        "두 번째 SELECT의 WHERE에서는 성명 뒤에 IN을 쓰고 두 이름을 유니코드 문자열 목록으로 넘기세요.",
      ],
    ),
    example(
      "지정된 이름을 제외한 학생 조회",
      "Students에서 김진희와 이준을 NOT IN으로 제외하고 나머지 학생의 번호와 이름을 조회하세요.",
      ["Students"],
      [
        "SELECT에 StudentID와 Name을 적고 FROM에 Students를 지정하세요.",
        "WHERE에서 Name에 NOT IN을 적용해 두 이름을 제외하세요. 필요하면 ORDER BY에 StudentID를 두어 확인하세요.",
      ],
      "SELECT StudentID, Name FROM dbo.Students\nWHERE Name NOT IN (N'김진희', N'이준')\nORDER BY StudentID;",
    ),
  ],
  dates: [
    example(
      "오늘부터 100일 뒤와 목표일까지 남은 일수",
      "서버 현재 시각, 지금부터 100일 뒤, 그리고 2040년 1월 10일까지 남은 일 경계 수를 한 행으로 조회하세요.",
      [],
      [
        "테이블 없이 SELECT에 세 가지 계산을 나열하세요. 현재 시각은 GETDATE로 구하세요.",
        "DATEADD에는 DAY 단위, 100일, 현재 시각을 순서대로 전달하세요.",
        "DATEDIFF에는 DAY 단위, 현재 시각, DATE로 변환한 목표일을 순서대로 전달하세요.",
      ],
    ),
    example(
      "연말에 시작한 과제 기한 계산하기",
      "시작일 2025년 12월 20일에 15일을 더해 마감일을 구하세요. 두 날짜 사이에 넘어간 월 경계 수도 표시하세요.",
      [],
      [
        "DECLARE로 시작일을 DATE 변수에 넣고, DATEADD의 DAY 단위로 15일을 더해 마감일 변수에 담으세요.",
        "SELECT에 마감일 변수를 적고 DATEDIFF에 MONTH 단위와 시작일, 마감일을 넘겨 월 경계 수를 표시하세요.",
      ],
      "DECLARE @시작일 DATE = '20251220';\nDECLARE @마감일 DATE = DATEADD(DAY, 15, @시작일);\nSELECT @마감일 AS 마감일, DATEDIFF(MONTH, @시작일, @마감일) AS 월경계수;",
    ),
  ],
  orphans: [
    example(
      "지원 명단에 없는 응시자 찾기",
      "exam의 응시자 중 exam_emp에 같은 성명이 없는 행을 NOT EXISTS로 찾아보세요.",
      ["exam", "exam_emp"],
      [
        "바깥 SELECT의 FROM에 응시 기록인 exam을 두고 별칭을 붙이세요.",
        "WHERE 다음의 NOT EXISTS 괄호에는 exam_emp를 조회하는 SELECT를 넣으세요. 안쪽 WHERE에서 안팎의 성명이 같은 행이 있는지 비교하세요.",
      ],
    ),
    example(
      "응시 기록에 이름이 없는 지원자 찾기",
      "exam_emp에서 exam에 같은 성명이 없는 지원자의 수험번호와 성명을 조회하세요. 수험번호 순으로 표시하세요.",
      ["exam_emp", "exam"],
      [
        "바깥 FROM은 지원 명단인 exam_emp로 두고 수험번호와 성명을 선택하세요.",
        "WHERE의 NOT EXISTS 안에서는 exam에 바깥 지원자와 같은 성명이 있는지 확인하세요.",
        "바깥 ORDER BY에 지원자의 수험번호를 지정하세요.",
      ],
      "SELECT a.수험번호, a.성명 FROM dbo.exam_emp AS a\nWHERE NOT EXISTS (SELECT 1 FROM dbo.exam AS b WHERE b.성명 = a.성명)\nORDER BY a.수험번호;",
    ),
  ],
  top: [
    example(
      "영어 상위 10명과 마지막 동점자",
      "영어 점수 내림차순으로 상위 10명의 응시 기록을 조회하고 10번째와 영어 점수가 같은 학생도 모두 포함하세요.",
      ["exam"],
      [
        "SELECT 다음에 TOP으로 10행을 지정하고 WITH TIES를 붙이세요.",
        "FROM에 exam을 쓰고 ORDER BY에는 영어 점수만 내림차순으로 지정하세요. 정렬에 학번을 추가하면 동점 판단 기준이 달라집니다.",
      ],
    ),
    example(
      "수학 점수 상위 다섯 명",
      "TOP으로 수학 점수가 가장 높은 다섯 명의 성명과 점수를 조회하세요. 같은 점수라면 학번이 작은 학생을 먼저 표시하세요.",
      ["exam"],
      [
        "SELECT에 TOP으로 5행을 제한한 뒤 성명과 수학을 나열하고 FROM에 exam을 쓰세요.",
        "ORDER BY에는 수학 내림차순을 먼저, 학번 오름차순을 두 번째 기준으로 지정하세요.",
      ],
      "SELECT TOP (5) 성명, 수학\nFROM dbo.exam\nORDER BY 수학 DESC, 학번;",
    ),
  ],
  alias: [
    example(
      "부서별 인원수 별칭으로 정렬하기",
      "지원자의 부서별 인원을 구하고 COUNT(*)의 별칭을 인원수로 지정하세요. 두 명 이상인 부서만 남긴 후 별칭으로 내림차순 정렬하세요.",
      ["exam_emp"],
      [
        "SELECT에 부서와 COUNT(*)를 넣고 AS로 인원수 별칭을 붙이세요. FROM은 exam_emp입니다.",
        "부서로 GROUP BY하고 HAVING에서는 COUNT(*)로 최소 인원 조건을 표현하세요.",
        "마지막 ORDER BY에는 인원수 별칭을 내림차순으로 사용할 수 있습니다.",
      ],
    ),
    example(
      "두 과목 총점을 별칭으로 정렬하기",
      "두 과목 점수가 모두 있는 응시자의 성명과 영어·수학 합계를 조회하세요. 합계에 총점 별칭을 붙이고 총점 내림차순으로 표시하세요.",
      ["exam"],
      [
        "SELECT에서 성명과 두 점수를 더한 식을 꺼내고, 합산식에 AS로 총점 별칭을 붙이세요.",
        "FROM에 exam을 지정하고 WHERE에는 두 점수가 모두 NULL이 아닌 조건을 AND로 연결하세요.",
        "ORDER BY에 총점 별칭을 내림차순으로 지정하세요.",
      ],
      "SELECT 성명, 영어 + 수학 AS 총점\nFROM dbo.exam\nWHERE 영어 IS NOT NULL AND 수학 IS NOT NULL\nORDER BY 총점 DESC, 학번;",
    ),
  ],
  sargable: [
    example(
      "수학 점수의 비교 기준을 먼저 계산",
      "수학 점수에 1.1을 곱한 값이 80을 넘는 학생을 골라보세요. WHERE에서 수학 열은 그대로 두고 비교 기준을 계산하세요.",
      ["exam"],
      [
        "SELECT와 FROM으로 exam의 응시 기록을 조회하는 틀을 만드세요.",
        "WHERE에서 수학 열을 그대로 쓰고, 기준값 쪽에서 80을 1.1로 나누세요. 원래 조건은 초과이므로 경계값은 제외하세요.",
      ],
    ),
    example(
      "가산점을 열에 더하지 않고 조건 표현하기",
      "영어에 5점을 가산했을 때 90점 이상인 학생의 성명과 원점수를 조회하세요. WHERE의 영어 열에는 산술 연산을 적용하지 마세요.",
      ["exam"],
      [
        "SELECT에 성명과 영어 원점수를 적고 FROM에 exam을 지정하세요.",
        "WHERE에서는 영어 열을 그대로 두세요. 비교할 점수 기준에서 가산점 5를 빼고, 그 이상인 행을 남기세요.",
      ],
      "SELECT 성명, 영어\nFROM dbo.exam\nWHERE 영어 >= 90 - 5\nORDER BY 영어 DESC, 학번;",
    ),
  ],
  dcl: [
    example(
      "현재 계정의 테이블 조회 권한 확인",
      "현재 DB 사용자, 직원 테이블 SELECT 권한, 데이터베이스 CONTROL 권한을 한 행에 표시하세요.",
      ["EMP"],
      [
        "FROM 없이 SELECT에 USER_NAME과 두 권한 조회식을 나열하세요.",
        "첫 HAS_PERMS_BY_NAME에는 dbo.EMP, OBJECT, SELECT를 순서대로 넘기고, 두 번째에는 DB_NAME으로 얻은 현재 DB 이름과 DATABASE, CONTROL을 넘기세요.",
      ],
    ),
    example(
      "부서 테이블 조회와 수정 권한 비교",
      "HAS_PERMS_BY_NAME을 써서 부서 테이블에 대한 SELECT와 UPDATE 권한을 비교하세요.",
      ["DEPT"],
      [
        "SELECT에 HAS_PERMS_BY_NAME 호출을 두 번 적고, 둘 다 대상은 dbo.DEPT, 대상 종류는 OBJECT로 지정하세요.",
        "마지막 인수에는 각각 SELECT와 UPDATE를 주고 결과 열에 조회·수정 권한을 구분할 별칭을 붙이세요.",
      ],
      "SELECT HAS_PERMS_BY_NAME('dbo.DEPT', 'OBJECT', 'SELECT') AS 조회권한,\n       HAS_PERMS_BY_NAME('dbo.DEPT', 'OBJECT', 'UPDATE') AS 수정권한;",
    ),
  ],
  procedure: [
    example(
      "부서 직원 조회 프로시저를 만들고 수정하기",
      "부서 번호 20을 받아 사원 번호와 이름을 조회하는 프로시저를 생성하고 실행하세요. sys.sp_helptext로 정의를 본 뒤 ALTER PROC으로 직무 열을 추가해 다시 실행하세요.",
      ["EMP"],
      [
        "BEGIN TRAN 다음에 GO로 배치를 나누고, CREATE PROC에서 정수형 부서 번호 매개변수를 선언하세요. AS 뒤의 본문에서 EMP의 부서 번호를 그 매개변수와 비교하세요.",
        "GO 뒤에 EXEC로 부서 20을 넘기고, sys.sp_helptext에는 만든 프로시저 이름을 넘기세요.",
        "새 배치에서 ALTER PROC으로 SELECT 목록에 JOB을 추가하세요. 마지막 배치에서 같은 인수로 다시 실행한 후 ROLLBACK하세요.",
      ],
    ),
    example(
      "부서별 직원 수를 구하는 프로시저",
      "부서 번호를 받는 저장 프로시저를 만들고, 부서 10과 30의 직원 수를 각각 EXEC로 확인하세요. 연습용 정의는 롤백하세요.",
      ["EMP"],
      [
        "BEGIN TRAN 뒤에 GO를 적고, 새 배치의 CREATE PROC에 정수형 부서 번호 매개변수를 선언하세요.",
        "본문의 SELECT에서 EMP의 행 수를 COUNT(*)로 구하고, WHERE의 부서 번호를 매개변수와 비교하세요.",
        "정의 뒤에 GO로 배치를 나누고 부서 번호를 하나씩 바꿔 EXEC한 뒤 ROLLBACK을 적으세요.",
      ],
      procedure(
        `dbo.PracticeDeptCount @DeptNo INT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT COUNT(*) AS 직원수 FROM dbo.EMP WHERE DEPTNO = @DeptNo;
END;`,
        `EXEC dbo.PracticeDeptCount 10;
EXEC dbo.PracticeDeptCount 30;`,
      ),
    ),
  ],
  "procedure-plans": [
    example(
      "일반 호출과 재컴파일 호출의 계획 비교",
      "부서 20 사원을 찾는 프로시저를 만들고 일반 호출과 WITH RECOMPILE 호출을 실행하세요. SET STATISTICS XML로 두 실제 실행 계획을 확인하세요.",
      ["EMP"],
      [
        "새 배치의 CREATE PROC에 부서 번호 매개변수를 선언하고, 본문에서 EMP를 해당 번호로 필터링하세요.",
        "GO 뒤에 일반 EXEC 호출을 둔 후 SET STATISTICS XML을 켜세요. 같은 인수로 두 번 호출하되 두 번째 호출의 끝에 WITH RECOMPILE을 붙이세요.",
        "SET STATISTICS XML을 끄고 두 결과에 이어 나오는 실행 계획 XML을 비교하세요. 트랜잭션으로 시작했다면 마지막에 ROLLBACK하세요.",
      ],
    ),
    example(
      "프로시저 안의 조회 문장만 재컴파일",
      "부서 번호로 부서명을 조회하는 프로시저를 만들고 SELECT에 OPTION (RECOMPILE)을 추가하세요. SET STATISTICS XML을 켜고 부서 10을 조회한 뒤 옵션을 끄고 롤백하세요.",
      ["DEPT"],
      [
        "BEGIN TRAN 뒤에 배치를 나누고, 부서 번호를 받는 CREATE PROC의 본문에서 DEPT의 DNAME을 꺼내세요.",
        "WHERE의 부서 번호 조건 뒤에 OPTION (RECOMPILE)을 붙여 해당 SELECT에만 재컴파일을 적용하세요.",
        "GO 뒤에서 STATISTICS XML을 켜고 EXEC로 부서 10을 넘기세요. 실행 후 XML 옵션을 끄고 ROLLBACK하세요.",
      ],
      procedure(
        `dbo.PracticeDeptPlan @DeptNo INT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT DNAME FROM dbo.DEPT WHERE DEPTNO = @DeptNo OPTION (RECOMPILE);
END;`,
        `SET STATISTICS XML ON;
EXEC dbo.PracticeDeptPlan 10;
SET STATISTICS XML OFF;`,
      ),
    ),
  ],
  "procedure-nocount": [
    example(
      "점수 변경과 NOCOUNT 설정 확인",
      "NOCOUNT ON인 프로시저에서 학번 1001의 영어 점수를 88점으로 바꾸고 @@ROWCOUNT를 확인하세요. 호출 전후의 점수와 NOCOUNT 설정을 비교하고 롤백하세요.",
      ["exam"],
      [
        "트랜잭션을 열고 새 배치에 학번과 점수를 받는 프로시저를 정의하세요. 본문 첫 부분에 SET NOCOUNT ON을 두세요.",
        "UPDATE의 WHERE로 학번을 제한하고, 바로 다음 문장에서 @@ROWCOUNT를 변수에 저장하세요. SELECT에 변경 점수와 처리 건수를 적으세요.",
        "호출 쪽에서 EXEC 전후 점수와 설정을 비교하세요. @@OPTIONS에 512를 비트 AND로 적용한 결과가 512이면 NOCOUNT가 켜져 있습니다. ROLLBACK 뒤 원래 점수를 다시 조회하세요.",
      ],
    ),
    example(
      "행 수 메시지를 꺼도 처리 건수가 남는지 확인",
      "NOCOUNT ON인 프로시저에서 테이블 변수에 두 행을 삽입하세요. INSERT 직후의 @@ROWCOUNT를 저장하고 SELECT로 보여 주세요.",
      [],
      [
        "프로시저의 AS 다음에 SET NOCOUNT ON을 두고 점수를 담을 테이블 변수와 처리 건수를 담을 정수 변수를 DECLARE하세요.",
        "테이블 변수에 INSERT한 바로 다음 줄에서 @@ROWCOUNT를 정수 변수에 복사하세요. 마지막 SELECT는 그 변수만 출력하면 됩니다.",
        "GO로 배치를 나눈 후 EXEC해 행 수 메시지가 꺼져도 처리 건수를 조회할 수 있는지 확인하세요.",
      ],
      procedure(
        `dbo.PracticeInsertCount
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @Scores TABLE (점수 INT);
  DECLARE @Rows INT;
  INSERT @Scores VALUES (70), (80);
  SET @Rows = @@ROWCOUNT;
  SELECT @Rows AS 처리건수;
END;`,
        "EXEC dbo.PracticeInsertCount;",
      ),
    ),
  ],
  "procedure-input": [
    example(
      "이름 하나를 전달해 응시 기록 찾기",
      "이름을 NCHAR(3) 입력 매개변수 하나로 받는 프로시저를 만드세요. EXEC에 김진희를 넘겨 exam에서 그 이름의 응시 기록을 조회하세요.",
      ["exam"],
      [
        "CREATE PROC에서 프로시저 이름 뒤, AS 앞에 NCHAR(3) 이름 매개변수 하나를 선언하세요.",
        "BEGIN과 END 사이에 SET NOCOUNT ON을 두고 exam의 전체 열을 SELECT하세요. WHERE에서 성명과 이름 매개변수를 등호로 비교하고, SELECT 뒤에 SET NOCOUNT OFF를 적으세요.",
        "GO로 생성 배치를 끝내고 EXEC 뒤에 프로시저 이름과 N 접두어를 붙인 한글 이름을 순서대로 적으세요.",
      ],
      examInputExamples.byName,
    ),
    example(
      "영어 점수 최저점과 최고점 전달하기",
      "최저점과 최고점을 TINYINT 입력 매개변수 두 개로 받는 프로시저를 만드세요. EXEC에 60과 100을 차례로 넘겨 범위 안의 응시 기록을 조회하세요.",
      ["exam"],
      [
        "CREATE PROC의 이름 뒤에 최저점과 최고점 매개변수를 TINYINT로 선언하고, 두 선언을 쉼표로 구분하세요.",
        "SET NOCOUNT ON과 OFF 사이에 exam의 전체 열을 조회하는 SELECT를 두세요. WHERE에서 영어에 BETWEEN을 쓰고, 최저점 매개변수와 최고점 매개변수를 AND로 연결하세요.",
        "GO 뒤에 EXEC로 프로시저를 호출하세요. 최저값, 최고값 순으로 두 값을 넘기면 경계값이 모두 포함됩니다.",
      ],
      examInputExamples.byEnglishRange,
    ),
  ],
  "procedure-return": [
    example(
      "점수 수정 결과를 정수와 문자로 받기",
      "수학 점수를 바꾸는 프로시저가 정수 상태 코드를 RETURN하고, 처리 건수와 문자 메시지를 OUTPUT으로 반환하게 하세요. 있는 학번과 없는 학번을 각각 실행한 뒤 롤백하세요.",
      ["exam"],
      [
        "프로시저에 학번·점수 입력 매개변수와 정수 건수·문자 메시지 매개변수를 선언하세요. 뒤의 두 매개변수에는 OUTPUT을 붙이세요.",
        "UPDATE 직후 @@ROWCOUNT를 건수에 저장하세요. 건수에 따라 메시지를 SET하고 각각에 맞는 정수 상태 코드를 RETURN하세요.",
        "호출 쪽에서 DECLARE로 값을 받을 변수를 만드세요. EXEC 왼쪽에는 상태 변수, 인수 목록에는 OUTPUT 받을 두 변수를 두세요. SELECT로 결과를 확인한 뒤 ROLLBACK하세요.",
      ],
    ),
    example(
      "검색 건수와 대상 존재 여부 반환",
      "기준 이상의 영어 점수를 받은 인원수를 OUTPUT에 저장하세요. 해당 학생이 있으면 0, 없으면 1을 RETURN하고 95점과 101점을 전달해 확인하세요.",
      ["exam"],
      [
        "CREATE PROC에 정수형 최소 점수와 인원수 OUTPUT 매개변수를 선언하세요.",
        "SELECT에서 영어가 기준 이상인 행을 COUNT(*)로 세어 OUTPUT 변수에 대입하세요. IF로 인원이 0인 경우를 검사해 RETURN 값을 나누세요.",
        "GO 뒤에서 같은 수신 변수를 두 EXEC에 사용하고, 호출마다 상태 코드와 인원수를 각각 SELECT하세요.",
      ],
      procedure(
        `dbo.PracticeEnglishCount @최소 INT, @인원 INT OUTPUT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT @인원 = COUNT(*) FROM dbo.exam WHERE 영어 >= @최소;
  IF @인원 = 0 RETURN 1;
  RETURN 0;
END;`,
        `DECLARE @상태 INT, @인원 INT;
EXEC @상태 = dbo.PracticeEnglishCount 95, @인원 OUTPUT;
SELECT @상태 AS 상태코드, @인원 AS 인원수;
EXEC @상태 = dbo.PracticeEnglishCount 101, @인원 OUTPUT;
SELECT @상태 AS 상태코드, @인원 AS 인원수;`,
      ),
    ),
  ],
  "procedure-if-else": [
    example(
      "두 과목의 합격 경계 확인",
      "영어와 수학이 모두 60 이상이면 합격, 그 외에는 불합격을 반환하는 프로시저를 만드세요. (60, 60)과 (60, 59)를 넣어 비교하세요.",
      [],
      [
        "프로시저에 영어와 수학 점수 매개변수를 정수로 선언하고, 판정 문구를 담을 변수를 본문에 DECLARE하세요.",
        "IF에서 두 과목의 하한 조건을 AND로 연결하세요. IF와 ELSE에서 판정 변수에 각각 다른 문구를 저장하세요.",
        "두 분기 뒤의 공통 SELECT로 점수와 판정을 보여 주고, GO 뒤에서 경계에 있는 두 점수 조합을 EXEC하세요.",
      ],
    ),
    example(
      "두 점수가 모두 80점 이상이면 우수",
      "두 과목의 점수가 모두 80점 이상이면 우수, 그 외에는 일반으로 표시하는 프로시저를 만드세요. (80, 80)과 (79, 90)으로 시험하세요.",
      [],
      [
        "CREATE PROC에서 정수형 점수 매개변수 두 개를 받으세요.",
        "IF에는 두 점수가 모두 기준 이상이라는 조건을 AND로 연결하세요. IF와 ELSE에 각각 판정 문구를 반환하는 SELECT를 두세요.",
        "GO 이후의 두 EXEC로 기준에 걸치는 입력을 확인하세요.",
      ],
      procedure(
        `dbo.PracticeScoreGrade @영어 INT, @수학 INT
AS
BEGIN
  SET NOCOUNT ON;
  IF @영어 >= 80 AND @수학 >= 80
    SELECT N'우수' AS 판정;
  ELSE
    SELECT N'일반' AS 판정;
END;`,
        `EXEC dbo.PracticeScoreGrade 80, 80;
EXEC dbo.PracticeScoreGrade 79, 90;`,
      ),
    ),
  ],
  "procedure-client-server": [
    example(
      "직접 조회와 프로시저 호출로 부서 목록 비교",
      "부서 번호와 부서 이름을 직접 SELECT하는 코드와 같은 목록을 반환하는 프로시저를 작성하세요. 두 방식의 결과를 비교하세요.",
      ["DEPT"],
      [
        "DEPT에서 DEPTNO와 DNAME을 꺼내 부서 번호로 정렬하는 SELECT를 작성하세요.",
        "별도 배치에서 같은 SELECT를 CREATE PROC의 AS 아래에 넣으세요. GO 뒤에 직접 조회와 EXEC를 나란히 실행해 목록과 순서를 비교하세요.",
      ],
    ),
    example(
      "공통 급여 조건을 서버로 옮기기",
      "월급 500만 원 이상인 직원을 직접 SELECT하세요. 같은 조건을 입력값으로 받는 서버 프로시저를 작성해 동일한 결과를 얻으세요.",
      ["EMP"],
      [
        "직접 조회는 EMP의 ENAME과 SAL을 꺼내고 WHERE에 금액 조건을 적으세요.",
        "프로시저 본문은 같은 열을 조회하되 WHERE 기준 금액만 입력 매개변수로 바꾸세요.",
        "GO 뒤 EXEC에 직접 조회와 같은 금액을 넘기세요. 두 조회의 정렬 기준도 맞추면 비교하기 쉽습니다.",
      ],
      procedure(
        `dbo.PracticeSalaryList @Minimum DECIMAL(12, 2)
AS
BEGIN
  SET NOCOUNT ON;
  SELECT ENAME, SAL FROM dbo.EMP WHERE SAL >= @Minimum ORDER BY EMPNO;
END;`,
        `SELECT ENAME, SAL FROM dbo.EMP WHERE SAL >= 5000000 ORDER BY EMPNO;
EXEC dbo.PracticeSalaryList @Minimum = 5000000;`,
      ),
    ),
  ],
  "procedure-integrity": [
    example(
      "점수 기본값과 범위 제약 확인",
      "자동 번호, 점수 기본값 0, 0~100점 범위 제약을 가진 임시 테이블을 만드세요. 점수를 생략한 행은 저장되고 101점 입력은 거부되는지 확인하세요.",
      [],
      [
        "CREATE TABLE에서 번호는 IDENTITY와 PRIMARY KEY로 정의하세요. 점수에는 DEFAULT와 범위를 검사할 CHECK를 붙이세요.",
        "첫 INSERT의 열 목록에서 점수를 생략해 기본값이 적용되게 하세요. 다음 INSERT에서는 허용 범위를 벗어난 점수를 명시하세요.",
        "두 번째 INSERT를 TRY에 넣고 CATCH에서 오류 번호를 확인하세요. 마지막 SELECT로 저장된 행을 조회하세요.",
      ],
    ),
    example(
      "강좌의 기본 학점과 허용 범위",
      "임시 강좌 테이블에서 학점 기본값을 3으로 지정하고 CHECK로 1~6학점만 허용하세요. 학점을 생략해 한 행을 넣고 0학점은 거부되는지 확인하세요.",
      [],
      [
        "CREATE TABLE에서 강좌번호를 PRIMARY KEY로 두세요. 학점에 NOT NULL, DEFAULT, 그리고 1~6 범위의 CHECK를 정의하세요.",
        "먼저 강좌번호만 INSERT해 학점 기본값을 쓰게 하세요. 두 번째 INSERT로 범위에서 벗어난 0을 시도하세요.",
        "두 번째 INSERT는 TRY에 넣어 CATCH에서 제약 위반을 확인하고, 마지막 SELECT에서 남은 강좌와 학점을 조회하세요.",
      ],
      `CREATE TABLE #PracticeCredits (
  강좌번호 INT PRIMARY KEY,
  학점 INT NOT NULL DEFAULT (3) CHECK (학점 BETWEEN 1 AND 6)
);
INSERT #PracticeCredits (강좌번호) VALUES (101);
BEGIN TRY
  INSERT #PracticeCredits VALUES (102, 0);
END TRY
BEGIN CATCH
  IF ERROR_NUMBER() <> 547 THROW;
  SELECT ERROR_NUMBER() AS 오류번호;
END CATCH;
SELECT 강좌번호, 학점 FROM #PracticeCredits;`,
    ),
  ],
};
