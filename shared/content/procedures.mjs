const lecture = ({
  id,
  title,
  database,
  explanation,
  clues,
  notes,
  summary,
  practice,
  caution,
  answer,
  references = [],
}) => ({
  id,
  title,
  database,
  explanation,
  caution,
  answer,
  pages: [],
  kind: "concept",
  category: "저장 프로시저",
  level: "확장",
  lecture: { clues, notes, summary, practice, references },
});

const examByName = `CREATE PROC dbo.LectureExamByName
  @name NCHAR(3)
AS
BEGIN
  SET NOCOUNT ON;
  SELECT * FROM dbo.exam
  WHERE 성명 = @name;
  SET NOCOUNT OFF;
END;
GO
EXEC dbo.LectureExamByName N'김진희';`;

const examByEnglishRange = `CREATE PROC dbo.LectureExamByEnglishRange
  @num TINYINT,
  @num1 TINYINT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT * FROM dbo.exam
  WHERE 영어 BETWEEN @num AND @num1;
  SET NOCOUNT OFF;
END;
GO
EXEC dbo.LectureExamByEnglishRange 60, 100;`;

const inputPracticeSql = (sql) => `BEGIN TRAN;
GO
${sql}
ROLLBACK;`;

export const examInputExamples = {
  byName: inputPracticeSql(examByName),
  byEnglishRange: inputPracticeSql(examByEnglishRange),
};

export const procedureLessons = [
  lecture({
    id: "procedure",
    title: "저장 프로시저 만들기, 호출하기, 수정하기",
    database: "company",
    explanation:
      "저장 프로시저는 반복해서 쓰는 SQL 작업을 이름이 있는 데이터베이스 객체로 저장합니다. 여러 클라이언트가 같은 이름으로 호출해 서버의 로직을 재사용할 수 있습니다.",
    clues: [
      "저장 프로시저와 클라이언트가 직접 보내는 일반 쿼리는 어디에 SQL을 두는가?",
      "프로시저를 만들고 호출하고 수정할 때 각각 어떤 명령을 쓰는가?",
    ],
    notes: [
      [
        "06:17, 07:05, 31:06",
        "일반 쿼리는 실행할 SQL 문을 전달합니다. 저장 프로시저의 호출자는 이름과 필요한 값만 넘기고, 서버는 해당 프로시저의 조회·수정 로직을 실행합니다.",
      ],
      [
        "13:27, 14:27, 20:39, 21:37",
        "CREATE PROC와 CREATE PROCEDURE는 같은 명령입니다. AS 뒤에 본문을 두고, 여러 문장은 BEGIN과 END로 묶을 수 있습니다. 실행은 EXEC 또는 EXECUTE로 합니다.",
      ],
      [
        "19:49, 22:27, 23:27, 24:27",
        "SSMS 개체 탐색기에서 데이터베이스 → 프로그래밍 기능 → 저장 프로시저를 펼쳐 확인합니다. sys.sp_helptext로 정의를 읽고 ALTER PROC으로 수정할 수 있습니다.",
      ],
    ],
    summary:
      "CREATE로 정의하고 EXEC로 호출합니다. 정의를 조회한 뒤 ALTER로 본문을 수정하면 같은 호출을 통해 새 로직이 실행됩니다.",
    practice:
      "부서 20의 사원 목록을 두 번 조회하세요. 첫 조회에서는 두 열, 수정한 뒤에는 직무를 포함해 세 열이 표시됩니다. 중간 결과에서 수정 전 정의도 확인하세요.",
    caution:
      "프로시저 생성과 수정은 각각 배치 첫 문장에 둡니다. 이 편집기는 GO에서 배치를 나눕니다. 다른 예제의 CREATE OR ALTER PROC은 이름이 새로우면 생성하고, 이미 있으면 정의를 수정합니다. 마지막 ROLLBACK은 연습용 정의를 되돌립니다.",
    answer: `BEGIN TRAN;
GO
CREATE PROC dbo.LectureGetDeptEmployees @DeptNo INT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT EMPNO, ENAME FROM dbo.EMP
  WHERE DEPTNO = @DeptNo ORDER BY EMPNO;
END;
GO
EXEC dbo.LectureGetDeptEmployees @DeptNo = 20;
EXEC sys.sp_helptext N'dbo.LectureGetDeptEmployees';
GO
ALTER PROC dbo.LectureGetDeptEmployees @DeptNo INT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT EMPNO, ENAME, JOB FROM dbo.EMP
  WHERE DEPTNO = @DeptNo ORDER BY EMPNO;
END;
GO
EXECUTE dbo.LectureGetDeptEmployees @DeptNo = 20;
ROLLBACK;`,
    references: [
      [
        "CREATE PROCEDURE",
        "https://learn.microsoft.com/ko-kr/sql/t-sql/statements/create-procedure-transact-sql",
      ],
      [
        "프로시저 정의 보기",
        "https://learn.microsoft.com/ko-kr/sql/relational-databases/stored-procedures/view-the-definition-of-a-stored-procedure",
      ],
    ],
  }),
  lecture({
    id: "procedure-plans",
    title: "실행 계획 캐시와 재컴파일",
    database: "company",
    explanation:
      "SQL Server는 실행 계획을 캐시해 같은 작업에 드는 컴파일 비용을 줄입니다. 데이터 분포나 호출할 때 넘기는 값이 달라지면 기존 계획의 효율도 달라질 수 있습니다.",
    clues: [
      "SQL Server는 실행 계획을 어떻게 고르고 왜 캐시에 보관하는가?",
      "데이터가 바뀌면 언제 다시 컴파일하는가?",
    ],
    notes: [
      [
        "08:07, 09:58, 20:39",
        "SQL Server는 구문을 분석하고 개체와 실행 권한을 확인합니다. 옵티마이저는 통계와 인덱스를 바탕으로 후보의 CPU·디스크 I/O 비용을 추정해 접근 방식과 연산 순서를 정합니다. 일반 T-SQL 프로시저는 보통 처음 실행할 때 계획을 만들며, 일반 쿼리도 조건이 맞으면 계획을 재사용할 수 있습니다.",
      ],
      [
        "10:56, 11:52, 12:51",
        "강의는 도로 상황이 바뀌면 내비게이션 경로를 다시 계산하는 예로 설명합니다. 테이블이 커지거나 매개변수별로 일치하는 행 수가 크게 다르면 기존 계획이 비효율적일 수 있습니다.",
      ],
      [
        "11:52, 12:51",
        "SQL Server는 스키마나 통계 변경 등 필요한 상황에서 자동으로 다시 컴파일할 수 있습니다. 필요할 때는 호출에 WITH RECOMPILE을 붙이거나, 개별 문장에 OPTION (RECOMPILE)을 붙이거나, sys.sp_recompile로 다음 실행의 재컴파일을 지정할 수 있습니다.",
      ],
    ],
    summary:
      "계획을 재사용하면 컴파일 비용을 아낄 수 있습니다. 실행이 느려졌을 때는 실제 계획과 매개변수별 결과를 살펴보고 재컴파일을 판단합니다.",
    practice:
      "일반 호출과 WITH RECOMPILE 호출에서 부서 20의 같은 결과를 확인하세요. 결과 3과 5의 실제 실행 계획 XML에서 PhysicalOp, EstimateRows, ActualRows를 비교하세요. XML 전문은 해당 결과를 JSON으로 내려받아 확인할 수 있습니다.",
    caution:
      "강의의 몇 달 또는 6개월 주기는 설명용 예시입니다. SQL Server에 정해진 재컴파일 주기는 없으며, 재컴파일 자체에도 CPU 비용이 듭니다. 작은 실습 데이터에서는 같은 계획이 나올 수 있습니다.",
    answer: `BEGIN TRAN;
GO
CREATE OR ALTER PROC dbo.LectureDeptPlan @DeptNo INT
AS
BEGIN
  SET NOCOUNT ON;
  SELECT EMPNO, ENAME FROM dbo.EMP
  WHERE DEPTNO = @DeptNo ORDER BY EMPNO;
END;
GO
EXEC dbo.LectureDeptPlan @DeptNo = 20;

SET STATISTICS XML ON;
EXEC dbo.LectureDeptPlan @DeptNo = 20;
EXEC dbo.LectureDeptPlan @DeptNo = 20 WITH RECOMPILE;
SET STATISTICS XML OFF;
ROLLBACK;`,
    references: [
      [
        "쿼리 처리와 계획 캐시",
        "https://learn.microsoft.com/ko-kr/sql/relational-databases/query-processing-architecture-guide",
      ],
      [
        "저장 프로시저 재컴파일",
        "https://learn.microsoft.com/ko-kr/sql/relational-databases/stored-procedures/recompile-a-stored-procedure",
      ],
      [
        "SET STATISTICS XML",
        "https://learn.microsoft.com/ko-kr/sql/t-sql/statements/set-statistics-xml-transact-sql",
      ],
    ],
  }),
  lecture({
    id: "procedure-nocount",
    title: "SET NOCOUNT와 UPDATE 실행 확인",
    database: "campus",
    explanation:
      "SET NOCOUNT ON은 문의 영향을 받은 행 수 메시지를 줄입니다. 프로시저 안에서 UPDATE가 실행되고 @@ROWCOUNT에 처리 건수가 기록되는지는 별도로 확인할 수 있습니다.",
    clues: [
      "NOCOUNT ON으로 숨기는 것은 무엇이며, 처리 건수는 어떻게 확인하는가?",
      "프로시저가 끝날 때 NOCOUNT를 어떻게 복원하는가?",
    ],
    notes: [
      [
        "15:22, 16:20",
        "SET NOCOUNT ON은 문이 끝났을 때 전송되는 영향받은 행 수 메시지를 억제합니다. 여러 문장이나 루프가 있는 프로시저에서 불필요한 메시지와 네트워크 전송을 줄일 수 있습니다. SELECT 결과와 @@ROWCOUNT는 계속 사용할 수 있습니다.",
      ],
      [
        "15:22",
        "프로시저 안에서 바꾼 SET 옵션은 반환 시 호출 전 값으로 복원됩니다. 세션에서 직접 옵션을 바꿨다면 이전 설정을 확인하고 복원합니다. OFF는 행 수 메시지를 다시 켭니다.",
      ],
      [
        "20:39, 56:36",
        "EXEC로 호출하면 프로시저의 UPDATE가 실제 대상 행을 바꿉니다. 바로 다음 문장에서 @@ROWCOUNT를 변수에 담으면 뒤의 SELECT나 SET이 바꾸기 전의 건수를 사용할 수 있습니다.",
      ],
    ],
    summary:
      "프로시저 첫 부분에 SET NOCOUNT ON을 두고, 처리 건수가 필요하면 UPDATE 직후 @@ROWCOUNT를 저장합니다.",
    practice:
      "학번 1001의 영어 점수와 NOCOUNT 설정을 호출 전·실행 중·호출 후에 비교하세요. 수정된 점수는 롤백 뒤 원래 값으로 돌아옵니다.",
    caution:
      "점수를 바꾸는 실습이므로 BEGIN TRAN부터 ROLLBACK 이후 조회까지 한 번에 실행하세요.",
    answer: `SET NOCOUNT OFF;
BEGIN TRAN;
GO
CREATE OR ALTER PROC dbo.LectureUpdateEnglish
  @StudentId INT, @English INT
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @Affected INT;
  UPDATE dbo.exam SET 영어 = @English WHERE 학번 = @StudentId;
  SET @Affected = @@ROWCOUNT;

  SELECT 학번, 영어 AS 변경한점수, @Affected AS 처리건수,
         (@@OPTIONS & 512) / 512 AS NOCOUNT설정
  FROM dbo.exam WHERE 학번 = @StudentId;
END;
GO
SELECT 학번, 영어 AS 원래점수, (@@OPTIONS & 512) / 512 AS NOCOUNT설정
FROM dbo.exam WHERE 학번 = 1001;
EXEC dbo.LectureUpdateEnglish @StudentId = 1001, @English = 88;
ROLLBACK;
SELECT 학번, 영어 AS 복원점수, (@@OPTIONS & 512) / 512 AS NOCOUNT설정
FROM dbo.exam WHERE 학번 = 1001;`,
    references: [
      [
        "SET NOCOUNT",
        "https://learn.microsoft.com/ko-kr/sql/t-sql/statements/set-nocount-transact-sql",
      ],
      [
        "SET 옵션의 적용 범위",
        "https://learn.microsoft.com/ko-kr/sql/t-sql/statements/set-statements-transact-sql",
      ],
    ],
  }),
  lecture({
    id: "procedure-input",
    title: "입력 매개변수로 이름과 점수 범위 검색",
    database: "campus",
    explanation:
      "이름 검색은 입력 매개변수 한 개를 받아 등호로 비교합니다. 영어 점수 범위 검색은 입력 매개변수 두 개를 받아 BETWEEN으로 비교합니다.",
    clues: [
      "이름 검색과 점수 범위 검색에 필요한 입력값은 각각 몇 개인가?",
      "EXEC 뒤에 최저점과 최고점을 어떤 순서로 전달하는가?",
    ],
    notes: [
      [
        "34:02, 34:59, 51:59",
        "프로시저 이름과 AS 사이에 @매개변수명과 자료형을 적습니다. 수업 화면의 NCHAR(3)과 이전 필기의 NCHAR(13)은 같은 고정 길이 유니코드 자료형에 서로 다른 길이를 지정한 예입니다. 호출할 때 한글 문자열에 N을 붙이면 유니코드 리터럴이 됩니다.",
      ],
      [
        "36:58, 37:55",
        "점수 범위 검색은 최저점과 최고점을 TINYINT 매개변수로 받습니다. BETWEEN은 두 경계를 모두 포함하므로 60, 100을 넘기면 60점과 100점도 조회 범위에 포함됩니다.",
      ],
      [
        "33:06, 36:58, 01:12:07",
        "EXEC 프로시저명 값1, 값2처럼 위치 순서에 맞추거나 @매개변수명 = 값으로 명시합니다. 본문에서만 사용할 지역 변수는 DECLARE @변수명 자료형으로 선언합니다.",
      ],
    ],
    summary:
      "CREATE PROC에 필요한 입력값을 선언하고 WHERE에서 사용합니다. EXEC에 값을 선언 순서대로 넘겨 다른 이름이나 점수 범위를 조회할 수 있습니다.",
    practice:
      "이름 검색에 김진희를, 별도의 점수 범위 검색에 60과 100을 넘겨 결과를 비교하세요. 같은 프로시저를 다른 인수로 호출해 출력이 어떻게 바뀌는지도 확인해 보세요.",
    caution:
      "NCHAR(3)은 세 글자 이름을 검색하는 연습용입니다. EXEC sys.sp_help N'dbo.exam'으로 테이블 구조를 확인할 수 있습니다. NOCOUNT OFF는 수업 화면에 맞춰 명시했으며, 프로시저가 끝나면 호출 전 설정이 복원됩니다. 예제 전체를 실행하면 GO로 생성과 호출을 나누고 ROLLBACK으로 연습용 정의를 정리합니다.",
    answer: inputPracticeSql(`-- 수업의 p2처럼 이름 한 개를 받는 예제
${examByName}
GO
-- 수업의 p3처럼 점수 두 개를 받는 예제
${examByEnglishRange}`),
    references: [
      [
        "저장 프로시저 매개변수 지정",
        "https://learn.microsoft.com/ko-kr/sql/relational-databases/stored-procedures/specify-parameters",
      ],
    ],
  }),
  lecture({
    id: "procedure-return",
    title: "RETURN 상태 코드와 OUTPUT 값 받기",
    database: "campus",
    explanation:
      "RETURN은 실행을 끝내면서 정수 하나를 돌려줍니다. OUTPUT 매개변수로는 처리 건수와 상태 설명처럼 서로 다른 자료형의 값을 함께 받을 수 있습니다.",
    clues: [
      "RETURN, OUTPUT, SELECT 결과 집합은 호출자가 각각 어떻게 받는가?",
      "UPDATE나 INSERT가 처리한 행 수는 언제 저장해야 하는가?",
    ],
    notes: [
      [
        "56:36, 57:38, 01:02:21",
        "UPDATE나 INSERT 직후의 @@ROWCOUNT를 변수에 저장합니다. 강의처럼 RETURN으로 처리 건수를 표현할 수 있습니다. 실무에서 RETURN은 상태 코드에 쓰고, 처리 건수 등 업무 값은 OUTPUT이나 결과 집합으로 전달하는 편이 명확합니다.",
      ],
      [
        "01:04:17, 01:06:14, 01:09:01, 01:10:00",
        "OUTPUT은 선언과 호출 양쪽에 씁니다. 호출 전에 받을 변수를 DECLARE하고, 예제에서는 입력 인수 뒤에 @처리건수 = @Rows OUTPUT처럼 붙입니다. 정수와 유니코드 문자열을 함께 받을 수 있습니다.",
      ],
      [
        "01:02:21, 01:12:07",
        "EXEC @Status = 프로시저명 구문으로 RETURN 값을 받습니다. 프로시저 내부의 일반 SELECT는 표 형태의 결과 집합을 호출자에게 바로 보냅니다. 호출 이후 SELECT로 받은 변수들을 확인할 수도 있습니다.",
      ],
    ],
    summary:
      "EXEC 앞의 변수에 RETURN 상태를 받고, 호출 인수에 지정한 변수에 OUTPUT 값을 받습니다.",
    practice:
      "있는 학번과 없는 학번으로 각각 호출해 상태 코드·처리 건수·문자 메시지를 비교하세요. 예제에서는 0이 정상 변경, 1이 대상 없음입니다.",
    caution:
      "@@ROWCOUNT를 먼저 저장하세요. 뒤따르는 SET, SELECT 등의 문장이 이 값을 바꿀 수 있습니다. 예제 점수 변경은 마지막에 롤백됩니다.",
    answer: `BEGIN TRAN;
GO
CREATE OR ALTER PROC dbo.LectureUpdateMath
  @학번 INT, @점수 INT,
  @처리건수 INT OUTPUT, @메시지 NVARCHAR(20) OUTPUT
AS
BEGIN
  SET NOCOUNT ON;
  UPDATE dbo.exam SET 수학 = @점수 WHERE 학번 = @학번;
  SET @처리건수 = @@ROWCOUNT;

  IF @처리건수 = 0
  BEGIN
    SET @메시지 = N'대상 없음';
    RETURN 1;
  END;

  SET @메시지 = N'수정 완료';
  RETURN 0;
END;
GO
DECLARE @Status INT, @Rows INT, @Message NVARCHAR(20);
EXEC @Status = dbo.LectureUpdateMath
  @학번 = 1001, @점수 = 90, @처리건수 = @Rows OUTPUT, @메시지 = @Message OUTPUT;
SELECT @Status AS 상태코드, @Rows AS 처리건수, @Message AS 메시지;

EXEC @Status = dbo.LectureUpdateMath
  @학번 = -1, @점수 = 90, @처리건수 = @Rows OUTPUT, @메시지 = @Message OUTPUT;
SELECT @Status AS 상태코드, @Rows AS 처리건수, @Message AS 메시지;
ROLLBACK;`,
    references: [
      [
        "프로시저에서 데이터 반환하기",
        "https://learn.microsoft.com/ko-kr/sql/relational-databases/stored-procedures/return-data-from-a-stored-procedure",
      ],
      [
        "@@ROWCOUNT",
        "https://learn.microsoft.com/ko-kr/sql/t-sql/functions/rowcount-transact-sql",
      ],
    ],
  }),
  lecture({
    id: "procedure-if-else",
    title: "IF와 ELSE로 합격 여부 판단하기",
    database: "campus",
    explanation:
      "영어와 수학 점수가 모두 60점 이상이면 합격으로 처리하고, 그 외에는 불합격으로 처리하는 프로시저를 작성합니다.",
    clues: [
      "두 과목이 기준을 모두 충족하는지 어떤 조건으로 검사하는가?",
      "IF 또는 ELSE에서 여러 문장을 실행하려면 어떻게 묶는가?",
    ],
    notes: [
      [
        "01:12:07, 01:14:39",
        "DECLARE로 판정 문구를 담을 지역 변수를 선언합니다. IF @영어 >= 60 AND @수학 >= 60이 참이면 합격을 지정하고, ELSE에서는 불합격을 지정합니다.",
      ],
      [
        "01:14:39, 01:15:31",
        "한 분기에 여러 문장을 실행할 때는 BEGIN과 END로 묶습니다. 아래 예제는 두 분기 모두 명확하게 묶고 마지막 SELECT 한 문장으로 판정을 보여 줍니다.",
      ],
    ],
    summary:
      "IF는 참인 조건의 문장을 실행합니다. AND로 두 과목 조건을 연결하면 두 점수 모두 기준을 통과해야 합격입니다.",
    practice: "(60, 60)과 (60, 59)를 차례로 전달해 합격 경계를 확인하세요.",
    caution:
      "이 예제에서는 NULL 점수로 조건을 비교하면 참으로 판정되지 않아 ELSE로 갑니다. 미응시를 따로 처리하려면 IS NULL 검사를 먼저 둡니다.",
    answer: `BEGIN TRAN;
GO
CREATE OR ALTER PROC dbo.LectureJudgeExam @영어 INT, @수학 INT
AS
BEGIN
  SET NOCOUNT ON;
  DECLARE @판정 NVARCHAR(10);
  IF @영어 >= 60 AND @수학 >= 60
  BEGIN
    SET @판정 = N'합격';
  END
  ELSE
  BEGIN
    SET @판정 = N'불합격';
  END;

  SELECT @영어 AS 영어, @수학 AS 수학, @판정 AS 판정;
END;
GO
EXEC dbo.LectureJudgeExam @영어 = 60, @수학 = 60;
EXEC dbo.LectureJudgeExam @영어 = 60, @수학 = 59;
ROLLBACK;`,
  }),
  lecture({
    id: "procedure-client-server",
    title: "팻 클라이언트 모델과 팻 서버 모델",
    database: "company",
    explanation:
      "팻(Fat, 강의 필기의 ‘펫’) 클라이언트와 팻 서버는 SQL 로직을 어디에 두는지에 따라 수정과 배포 흐름이 달라집니다.",
    clues: [
      "같은 조회 조건을 바꾸려면 각 모델에서 어디를 수정하는가?",
      "저장 프로시저를 공유할 때 생기는 장점과 관리할 점은 무엇인가?",
    ],
    notes: [
      [
        "26:19, 27:18, 28:12, 29:10",
        "팻 클라이언트 모델에서는 각 프로그램이 쿼리를 가지고 직접 보냅니다. 공통 쿼리를 바꾸면 그 쿼리를 포함한 프로그램을 함께 수정하고 배포해야 합니다.",
      ],
      [
        "30:10, 31:06",
        "팻 서버 모델에서는 공통 SQL을 저장 프로시저로 두고 클라이언트는 이름과 인수를 보냅니다. 호출 규격을 유지하면 서버의 본문 변경이 모든 호출에 반영됩니다.",
      ],
      [
        "31:06, 01:23:55, 01:24:50",
        "사용자가 적은 소규모 환경에서는 클라이언트에 쿼리를 둘 수 있습니다. 여러 프로그램이 같은 업무 규칙을 쓰는 기업 환경에서는 프로시저로 중앙 관리하기 쉽습니다. 계획 재사용의 이점이 있고, 서버 배포와 성능 변화도 관리해야 합니다.",
      ],
    ],
    summary:
      "여러 클라이언트가 동일한 로직을 쓰면 서버 프로시저로 변경 지점을 한곳에 모을 수 있습니다.",
    practice:
      "직접 SELECT와 EXEC가 같은 부서 목록을 돌려주는지 비교하세요. 어떤 조건을 공통으로 바꾼다면 각 방식에서 어느 코드를 바꿀지 생각해 보세요.",
    caution:
      "중앙에서 본문을 수정하더라도 입력 매개변수나 결과 열이 달라지면 호출 프로그램도 점검해야 합니다. 직접 SQL과 프로시저 중 어느 쪽이 빠른지는 실제 실행 계획에 따라 달라집니다.",
    answer: `BEGIN TRAN;
GO
CREATE OR ALTER PROC dbo.LectureDeptList
AS
BEGIN
  SET NOCOUNT ON;
  SELECT DEPTNO, DNAME FROM dbo.DEPT ORDER BY DEPTNO;
END;
GO
-- 클라이언트에 쿼리를 두는 방식
SELECT DEPTNO, DNAME FROM dbo.DEPT ORDER BY DEPTNO;
-- 서버 프로시저를 호출하는 방식
EXEC dbo.LectureDeptList;
ROLLBACK;`,
  }),
  lecture({
    id: "procedure-integrity",
    title: "데이터 무결성, 제약 조건, 용량과 속도",
    database: "campus",
    explanation:
      "무결성은 데이터가 정해진 규칙에 맞고 서로 일관되도록 보장하는 성질입니다. 데이터베이스가 저장 시점에 규칙을 적용하면 여러 프로그램이 데이터를 수정해도 같은 기준을 지킬 수 있습니다.",
    clues: [
      "잘못된 값이 쌓이기 전에 어떤 규칙을 테이블에 정의할 수 있는가?",
      "DEFAULT, CHECK, IDENTITY에는 각각 어떤 역할이 있는가?",
      "용량과 속도의 트레이드오프는 어떤 경우에 생기는가?",
    ],
    notes: [
      [
        "01:22:04",
        "잘못된 값은 쌓인 뒤에 찾고 수정하기 어렵습니다. CHECK로 점수 범위를 제한하고, NOT NULL로 값 입력을 강제할 수 있습니다. PRIMARY KEY와 UNIQUE는 중복을 막고, FOREIGN KEY는 유효한 행만 참조하게 합니다.",
      ],
      [
        "01:22:04",
        "DEFAULT는 INSERT에서 열을 생략하거나 DEFAULT를 지정할 때 기본값을 채웁니다. IDENTITY는 번호를 자동 생성하는 열 속성입니다. 번호를 고유하게 하려면 PRIMARY KEY 또는 UNIQUE를 함께 정의합니다.",
      ],
      [
        "01:21:06",
        "앞서 배운 DML의 SELECT·INSERT·UPDATE·DELETE는 조회와 변경에 쓰고, GRANT·REVOKE 등의 DCL은 권한을 관리합니다. 강의에서 강조한 용량과 속도의 균형은 인덱스에서 볼 수 있습니다. 조회는 빨라질 수 있지만 저장 공간이 필요하고 데이터 변경 때 인덱스도 갱신합니다.",
      ],
    ],
    summary:
      "테이블 규칙으로 무결성을 지키고, 저장 공간과 조회·변경 비용은 작업 유형에 맞춰 균형을 잡습니다.",
    practice:
      "점수를 생략한 행에는 기본값 0이 들어가고, 101점은 CHECK에 걸리는지 확인하세요. 정상 행의 ID는 자동으로 생성됩니다.",
    caution:
      "CHECK는 조건 결과가 거짓인 값을 막습니다. 예제처럼 NULL도 막으려면 NOT NULL을 함께 선언하세요. 실습은 임시 테이블에서 진행됩니다.",
    answer: `CREATE TABLE #LectureScores (
  점수ID INT IDENTITY(1, 1) PRIMARY KEY,
  성명 NVARCHAR(20) NOT NULL,
  점수 INT NOT NULL DEFAULT (0) CHECK (점수 BETWEEN 0 AND 100)
);

INSERT #LectureScores (성명) VALUES (N'기본값 예시');
INSERT #LectureScores (성명, 점수) VALUES (N'정상 점수', 75);

BEGIN TRY
  INSERT #LectureScores (성명, 점수) VALUES (N'범위 밖 점수', 101);
END TRY
BEGIN CATCH
  IF ERROR_NUMBER() <> 547 THROW;
  SELECT ERROR_NUMBER() AS 오류번호, N'CHECK 위반으로 저장 거부' AS 결과;
END CATCH;

SELECT 점수ID, 성명, 점수 FROM #LectureScores ORDER BY 점수ID;`,
    references: [
      [
        "CREATE TABLE과 제약 조건",
        "https://learn.microsoft.com/ko-kr/sql/t-sql/statements/create-table-transact-sql",
      ],
      [
        "IDENTITY 열 속성",
        "https://learn.microsoft.com/ko-kr/sql/t-sql/statements/create-table-transact-sql-identity-property",
      ],
    ],
  }),
];
