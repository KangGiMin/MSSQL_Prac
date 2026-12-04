import { conceptPracticeExamples } from "./content/concept-practice.mjs";

const define = (database, items) =>
  items.map((item) => ({
    ...item,
    database,
    id: `practice-${database}-${item.id}`,
  }));

export const practiceProblems = [
  ...define("company", [
    {
      id: "salary",
      title: "월급이 높은 직원 찾기",
      tables: ["EMP"],
      requirements: [
        "월급(SAL)이 5,000,000원 이상인 직원의 이름(ENAME)과 월급을 조회하세요.",
        "월급이 높은 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 ENAME과 SAL을 쓰고 FROM에 EMP를 지정하세요.",
        "WHERE에서 SAL이 기준 금액 이상인 행만 남기고, ORDER BY에서 SAL을 내림차순으로 정렬하세요.",
      ],
      answer:
        "SELECT ENAME, SAL\nFROM dbo.EMP\nWHERE SAL >= 5000000\nORDER BY SAL DESC;",
    },
    {
      id: "department",
      title: "개발 부서 직원 조회",
      tables: ["EMP"],
      requirements: [
        "부서 번호(DEPTNO)가 20인 직원의 이름과 직무(JOB)를 조회하세요.",
        "직원 번호(EMPNO) 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에서 ENAME과 JOB을 선택하고 FROM에 EMP를 적으세요.",
        "WHERE에는 DEPTNO로 개발 부서를 고르는 조건을 쓰고, ORDER BY에는 EMPNO를 지정하세요. 두 열은 결과 목록에 넣지 않아도 됩니다.",
      ],
      answer:
        "SELECT ENAME, JOB\nFROM dbo.EMP\nWHERE DEPTNO = 20\nORDER BY EMPNO;",
    },
    {
      id: "commission",
      title: "수당이 정해지지 않은 직원",
      tables: ["EMP"],
      requirements: [
        "수당(COMM)이 NULL인 직원의 이름과 월급을 조회하세요.",
        "직원 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에는 이름과 월급 열을 쓰고 FROM에는 EMP를 지정하세요.",
        "WHERE에서 COMM이 비어 있는 행을 IS NULL로 고르세요.",
        "ORDER BY에서 EMPNO를 기준으로 정렬하세요.",
      ],
      answer:
        "SELECT ENAME, SAL\nFROM dbo.EMP\nWHERE COMM IS NULL\nORDER BY EMPNO;",
    },
    {
      id: "total-pay",
      title: "월급과 수당을 합한 금액",
      tables: ["EMP"],
      requirements: [
        "모든 직원의 이름과 월급·수당의 합계를 조회하세요.",
        "NULL 수당은 0으로 처리하고 합계 열 이름을 총급여로 지정하세요.",
        "총급여가 높은 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 ENAME과 총급여 계산식을 두세요. COMM이 NULL일 때는 COALESCE로 0을 사용한 뒤 SAL에 더하세요.",
        "계산식에 AS로 총급여 별칭을 주고 FROM에 EMP를 쓰세요.",
        "ORDER BY에서 방금 만든 별칭을 내림차순으로 정렬하세요.",
      ],
      answer:
        "SELECT ENAME, SAL + COALESCE(COMM, 0) AS 총급여\nFROM dbo.EMP\nORDER BY 총급여 DESC;",
    },
    {
      id: "department-count",
      title: "부서별 직원 수 세기",
      tables: ["EMP"],
      requirements: [
        "부서 번호별로 직원 수를 집계하세요.",
        "직원 수 열 이름은 직원수로 지정하고, 부서 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 DEPTNO와 COUNT(*)로 구한 직원수를 적고 FROM에 EMP를 지정하세요.",
        "GROUP BY에서 DEPTNO가 같은 직원들을 묶고, ORDER BY에도 DEPTNO를 지정하세요.",
      ],
      answer:
        "SELECT DEPTNO, COUNT(*) AS 직원수\nFROM dbo.EMP\nGROUP BY DEPTNO\nORDER BY DEPTNO;",
    },
    {
      id: "department-name",
      title: "직원 이름 옆에 부서명 붙이기",
      tables: ["EMP", "DEPT"],
      requirements: [
        "직원 이름(ENAME)과 해당 부서명(DNAME)을 조회하세요.",
        "직원과 부서의 DEPTNO를 연결하고 직원 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 EMP의 ENAME과 DEPT의 DNAME을 적으세요. 열이 어느 테이블 소속인지 별칭으로 표시하세요.",
        "FROM에 EMP를 두고 DEPT를 JOIN하세요. ON에는 두 테이블의 DEPTNO가 같은 조건을 쓰고 ORDER BY에는 직원의 EMPNO를 두세요.",
      ],
      answer:
        "SELECT e.ENAME, d.DNAME\nFROM dbo.EMP AS e\nJOIN dbo.DEPT AS d ON e.DEPTNO = d.DEPTNO\nORDER BY e.EMPNO;",
    },
    {
      id: "above-average",
      title: "평균 월급보다 많이 받는 직원",
      tables: ["EMP"],
      requirements: [
        "전체 직원의 평균 월급보다 월급이 높은 직원의 이름과 월급을 조회하세요.",
        "월급이 높은 순서로 정렬하세요.",
      ],
      hint: [
        "바깥 SELECT에 ENAME과 SAL을 적고 FROM에 EMP를 지정하세요.",
        "WHERE에서 SAL을 평균과 비교하세요. 비교값 자리에 EMP 전체의 AVG를 구하는 SELECT를 괄호로 넣으세요.",
        "바깥 ORDER BY에서 SAL을 내림차순으로 정렬하세요.",
      ],
      answer:
        "SELECT ENAME, SAL\nFROM dbo.EMP\nWHERE SAL > (SELECT AVG(SAL) FROM dbo.EMP)\nORDER BY SAL DESC;",
    },
    {
      id: "empty-department",
      title: "아직 직원이 없는 부서",
      tables: ["DEPT", "EMP"],
      requirements: [
        "직원이 한 명도 배치되지 않은 부서의 번호와 부서명을 조회하세요.",
        "부서 번호 순서로 정렬하세요.",
      ],
      hint: [
        "바깥 SELECT에 부서 번호와 이름을 쓰고 FROM은 DEPT로 시작하세요.",
        "WHERE에 NOT EXISTS를 두고, 안쪽 SELECT의 FROM은 EMP로 지정하세요. 안쪽 WHERE에서는 직원의 DEPTNO와 바깥 부서의 DEPTNO를 비교하세요.",
        "바깥 ORDER BY에 부서 번호를 지정하세요.",
      ],
      answer:
        "SELECT d.DEPTNO, d.DNAME\nFROM dbo.DEPT AS d\nWHERE NOT EXISTS (\n  SELECT 1 FROM dbo.EMP AS e WHERE e.DEPTNO = d.DEPTNO\n)\nORDER BY d.DEPTNO;",
    },
  ]),
  ...define("store", [
    {
      id: "price",
      title: "3만 원 이하 상품 찾기",
      tables: ["Products"],
      requirements: [
        "가격(Price)이 30,000원 이하인 상품의 이름(Name)과 가격을 조회하세요.",
        "가격이 낮은 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에서 Name과 Price를 꺼내고 FROM에 Products를 지정하세요.",
        "WHERE에서 Price에 이하 조건을 쓰고, ORDER BY에 Price를 오름차순으로 지정하세요.",
      ],
      answer:
        "SELECT Name, Price\nFROM dbo.Products\nWHERE Price <= 30000\nORDER BY Price;",
    },
    {
      id: "out-of-stock",
      title: "품절 상품 확인",
      tables: ["Products"],
      requirements: [
        "재고(Stock)가 0인 상품의 번호(ProductID), 이름, 재고를 조회하세요.",
        "상품 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 ProductID, Name, Stock을 나열하고 FROM은 Products로 지정하세요.",
        "WHERE에는 Stock이 0과 같은 조건을, ORDER BY에는 ProductID를 적으세요.",
      ],
      answer:
        "SELECT ProductID, Name, Stock\nFROM dbo.Products\nWHERE Stock = 0\nORDER BY ProductID;",
    },
    {
      id: "seoul-customers",
      title: "서울 고객 목록",
      tables: ["Customers"],
      requirements: [
        "거주 도시(City)가 서울인 고객의 이름(Name)과 이메일(Email)을 조회하세요.",
        "고객 번호(CustomerID) 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 Name과 Email을 쓰고 FROM에 Customers를 지정하세요.",
        "WHERE에서 City를 서울과 비교하세요. 한글 값에는 N 접두어를 붙이고 ORDER BY에 CustomerID를 두세요.",
      ],
      answer:
        "SELECT Name, Email\nFROM dbo.Customers\nWHERE City = N'서울'\nORDER BY CustomerID;",
    },
    {
      id: "category-average",
      title: "상품 분류별 평균 가격",
      tables: ["Products"],
      requirements: [
        "상품 분류(Category)별 평균 가격을 구하고 열 이름을 평균가격으로 지정하세요.",
        "평균 가격이 높은 분류부터 표시하세요.",
      ],
      hint: [
        "SELECT에 Category와 AVG로 계산한 평균가격을 쓰고, FROM에 Products를 지정하세요.",
        "GROUP BY에서 Category별로 묶고 ORDER BY에서 평균가격 별칭을 내림차순으로 사용하세요.",
      ],
      answer:
        "SELECT Category, AVG(Price) AS 평균가격\nFROM dbo.Products\nGROUP BY Category\nORDER BY 평균가격 DESC;",
    },
    {
      id: "order-customer",
      title: "누가 주문했는지 확인하기",
      tables: ["Orders", "Customers"],
      requirements: [
        "주문 번호(OrderID), 주문한 고객의 이름(Name), 주문 상태(Status)를 조회하세요.",
        "고객 번호(CustomerID)로 연결하고 주문 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에는 Orders의 OrderID, Customers의 Name, Orders의 Status 순으로 적으세요.",
        "FROM에 Orders를 두고 Customers를 JOIN하세요. ON에서 양쪽 CustomerID가 같은 조건을 쓰세요.",
        "ORDER BY에는 주문 쪽의 OrderID를 지정하세요.",
      ],
      answer:
        "SELECT o.OrderID, c.Name, o.Status\nFROM dbo.Orders AS o\nJOIN dbo.Customers AS c ON o.CustomerID = c.CustomerID\nORDER BY o.OrderID;",
    },
    {
      id: "order-total",
      title: "주문별 결제 금액 계산",
      tables: ["OrderItems"],
      requirements: [
        "주문 번호(OrderID)별로 수량(Quantity) × 주문 당시 단가(UnitPrice)의 합계를 구하세요.",
        "합계 열 이름은 주문금액으로 지정하고 주문 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 OrderID와 주문금액 계산식을 쓰고 FROM에 OrderItems를 두세요.",
        "계산식은 Quantity와 UnitPrice를 곱한 뒤 SUM으로 감싸세요. GROUP BY와 ORDER BY에는 OrderID를 사용하세요.",
      ],
      answer:
        "SELECT OrderID, SUM(Quantity * UnitPrice) AS 주문금액\nFROM dbo.OrderItems\nGROUP BY OrderID\nORDER BY OrderID;",
    },
    {
      id: "repeat-customer",
      title: "두 번 이상 주문한 고객",
      tables: ["Orders"],
      requirements: [
        "주문 상태와 관계없이 고객 번호별 주문 수를 집계하세요.",
        "주문이 2건 이상인 고객 번호(CustomerID)와 주문수만 표시하고 고객 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에서 CustomerID와 COUNT(*)로 센 주문수를 꺼내고 FROM은 Orders로 지정하세요.",
        "GROUP BY에 CustomerID를 쓰세요. 주문 상태와 관계없이 집계하고, HAVING에서 주문 건수가 두 건 이상인 묶음만 남기세요.",
        "ORDER BY에서 CustomerID를 기준으로 정렬하세요.",
      ],
      answer:
        "SELECT CustomerID, COUNT(*) AS 주문수\nFROM dbo.Orders\nGROUP BY CustomerID\nHAVING COUNT(*) >= 2\nORDER BY CustomerID;",
    },
    {
      id: "no-order",
      title: "아직 주문하지 않은 고객",
      tables: ["Customers", "Orders"],
      requirements: [
        "주문 내역이 없는 고객의 번호(CustomerID)와 이름(Name)을 조회하세요.",
        "고객 번호 순서로 정렬하세요.",
      ],
      hint: [
        "바깥 SELECT의 FROM에 Customers를 지정하고 번호와 이름을 꺼내세요.",
        "WHERE에 NOT EXISTS를 두고 괄호 안에서 Orders를 조회하세요. 안쪽 WHERE에서 주문의 CustomerID와 바깥 고객의 CustomerID가 같은지 확인하세요.",
        "바깥 ORDER BY에 고객 번호를 지정하세요.",
      ],
      answer:
        "SELECT c.CustomerID, c.Name\nFROM dbo.Customers AS c\nWHERE NOT EXISTS (\n  SELECT 1 FROM dbo.Orders AS o WHERE o.CustomerID = c.CustomerID\n)\nORDER BY c.CustomerID;",
    },
  ]),
  ...define("campus", [
    {
      id: "english",
      title: "영어 고득점 학생 찾기",
      tables: ["exam"],
      requirements: [
        "영어 점수가 90점 이상인 학생의 성명과 영어 점수를 조회하세요.",
        "영어 점수가 높은 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에는 성명과 영어를, FROM에는 exam을 쓰세요.",
        "WHERE에서 영어가 기준 이상인 조건을 쓰고 ORDER BY에서 영어를 내림차순으로 정렬하세요.",
      ],
      answer:
        "SELECT 성명, 영어\nFROM dbo.exam\nWHERE 영어 >= 90\nORDER BY 영어 DESC;",
    },
    {
      id: "math-range",
      title: "수학 점수가 특정 범위인 학생",
      tables: ["exam"],
      requirements: [
        "수학 점수가 70점 이상 85점 이하인 학생의 성명과 수학 점수를 조회하세요.",
        "수학 점수가 높은 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 성명과 수학 점수를 쓰고 FROM에 exam을 지정하세요.",
        "WHERE에서는 수학에 BETWEEN을 적용해 두 경계를 함께 포함하세요. ORDER BY에서 수학을 내림차순으로 정렬하세요.",
      ],
      answer:
        "SELECT 성명, 수학\nFROM dbo.exam\nWHERE 수학 BETWEEN 70 AND 85\nORDER BY 수학 DESC;",
    },
    {
      id: "missing-english",
      title: "영어 점수가 없는 학생",
      tables: ["exam"],
      requirements: [
        "영어 점수가 NULL인 학생의 성명과 학번을 조회하세요.",
        "학번 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에는 성명과 학번만 적고 FROM에 exam을 지정하세요.",
        "WHERE에서는 영어 열을 IS NULL로 검사하고 ORDER BY에서는 학번을 사용하세요.",
      ],
      answer:
        "SELECT 성명, 학번\nFROM dbo.exam\nWHERE 영어 IS NULL\nORDER BY 학번;",
    },
    {
      id: "major-count",
      title: "전공별 학생 수",
      tables: ["Students"],
      requirements: [
        "전공(Major)별 학생 수를 구하고 열 이름을 학생수로 지정하세요.",
        "학생 수가 많은 순서로, 학생 수가 같으면 전공 이름 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 Major와 COUNT(*)를 적고, 집계에 학생수 별칭을 붙이세요. FROM은 Students입니다.",
        "GROUP BY에서 Major별로 묶으세요. ORDER BY의 첫 기준은 학생수 내림차순, 두 번째 기준은 Major 오름차순입니다.",
      ],
      answer:
        "SELECT Major, COUNT(*) AS 학생수\nFROM dbo.Students\nGROUP BY Major\nORDER BY 학생수 DESC, Major;",
    },
    {
      id: "course-average",
      title: "강좌별 평균 성적",
      tables: ["Enrollments"],
      requirements: [
        "강좌 번호(CourseID)별 점수(Score)의 평균을 구하세요.",
        "열 이름을 평균점수로 지정하고 강좌 번호 순서로 정렬하세요. NULL 점수는 평균에서 제외합니다.",
      ],
      hint: [
        "SELECT에는 CourseID와 AVG로 계산한 평균점수를 쓰고 FROM에 Enrollments를 두세요. Score를 AVG에 넘기면 NULL 점수는 평균에서 빠집니다.",
        "GROUP BY와 ORDER BY에 모두 CourseID를 지정하세요.",
      ],
      answer:
        "SELECT CourseID, AVG(Score) AS 평균점수\nFROM dbo.Enrollments\nGROUP BY CourseID\nORDER BY CourseID;",
    },
    {
      id: "course-students",
      title: "데이터베이스 수강생 확인",
      tables: ["Students", "Enrollments"],
      requirements: [
        "강좌 번호(CourseID)가 101인 수강 기록의 학생 이름(Name)과 점수(Score)를 조회하세요.",
        "학생 번호(StudentID)로 연결하고 점수가 높은 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에서 Students의 Name과 Enrollments의 Score를 가져오세요.",
        "FROM에 Enrollments를 두고 Students를 JOIN한 뒤, ON에 양쪽 StudentID의 일치 조건을 쓰세요.",
        "WHERE로 Enrollments의 CourseID를 제한하고 ORDER BY에서 Score를 내림차순으로 지정하세요.",
      ],
      answer:
        "SELECT s.Name, e.Score\nFROM dbo.Students AS s\nJOIN dbo.Enrollments AS e ON s.StudentID = e.StudentID\nWHERE e.CourseID = 101\nORDER BY e.Score DESC;",
    },
    {
      id: "course-title",
      title: "성적표에 강좌명 표시하기",
      tables: ["Courses", "Enrollments"],
      requirements: [
        "수강 기록마다 강좌 이름(Title), 학생 번호(StudentID), 점수(Score)를 조회하세요.",
        "강좌 번호(CourseID)로 연결하고 강좌 번호, 학생 번호 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 Courses의 Title, Enrollments의 StudentID와 Score를 순서대로 적으세요.",
        "FROM과 JOIN으로 두 테이블을 연결하고 ON에 양쪽 CourseID가 같은 조건을 적으세요.",
        "ORDER BY에서 CourseID를 먼저, StudentID를 두 번째 기준으로 두세요.",
      ],
      answer:
        "SELECT c.Title, e.StudentID, e.Score\nFROM dbo.Courses AS c\nJOIN dbo.Enrollments AS e ON c.CourseID = e.CourseID\nORDER BY c.CourseID, e.StudentID;",
    },
    {
      id: "duplicate-name",
      title: "같은 이름의 응시자 찾기",
      tables: ["exam"],
      requirements: [
        "exam에서 같은 성명이 2번 이상 나오는 이름과 인원수를 조회하세요.",
        "인원수 열 이름을 지정하고 성명 순서로 정렬하세요.",
      ],
      hint: [
        "SELECT에 성명과 COUNT(*)로 구한 인원수를 적고 FROM에 exam을 지정하세요.",
        "GROUP BY에서 성명별로 묶고 HAVING에 두 번 이상 나오는 묶음의 조건을 적으세요.",
        "ORDER BY에서 성명으로 정렬하세요.",
      ],
      answer:
        "SELECT 성명, COUNT(*) AS 인원수\nFROM dbo.exam\nGROUP BY 성명\nHAVING COUNT(*) >= 2\nORDER BY 성명;",
    },
  ]),
];

function pickProblem(pool, previousId, random) {
  const candidates = pool.filter((problem) => problem.id !== previousId);
  const choices = candidates.length ? candidates : pool;
  return choices.length ? choices[Math.floor(random() * choices.length)] : null;
}

export function pickPracticeProblem(
  database,
  previousId,
  random = Math.random,
) {
  const pool = practiceProblems.filter(
    (problem) => problem.database === database,
  );
  return pickProblem(pool, previousId, random);
}

export function pickConceptPracticeProblem(
  lesson,
  previousId,
  random = Math.random,
) {
  if (lesson.kind !== "concept") return null;
  const examples = conceptPracticeExamples[lesson.id];
  if (!Array.isArray(examples)) return null;
  const pool = examples.map((example, index) => ({
    ...example,
    id: `practice-concept-${lesson.id}-${index + 1}`,
    database: lesson.database,
    answer: example.answer ?? lesson.answer,
  }));
  return pickProblem(pool, previousId, random);
}
