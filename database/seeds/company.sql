CREATE TABLE dbo.DEPT (
    DEPTNO INT           CONSTRAINT PK_DEPT PRIMARY KEY,
    DNAME  NVARCHAR (30) NOT NULL,
    LOC    NVARCHAR (30)
);

CREATE TABLE dbo.EMP (
    EMPNO    INT             CONSTRAINT PK_EMP PRIMARY KEY,
    ENAME    NVARCHAR (30)   NOT NULL,
    JOB      NVARCHAR (30)  ,
    MGR      INT             NULL,
    HIREDATE DATE            NOT NULL,
    SAL      DECIMAL (12, 2) NOT NULL,
    COMM     DECIMAL (12, 2) NULL,
    DEPTNO   INT             CONSTRAINT FK_EMP_DEPT FOREIGN KEY REFERENCES dbo.DEPT (DEPTNO)
);

CREATE TABLE dbo.SALGRADE (
    GRADE INT             PRIMARY KEY,
    LOSAL DECIMAL (12, 2),
    HISAL DECIMAL (12, 2)
);

CREATE TABLE dbo.BONUS (
    ENAME NVARCHAR (30)  ,
    JOB   NVARCHAR (30)  ,
    SAL   DECIMAL (12, 2),
    COMM  DECIMAL (12, 2)
);

INSERT  dbo.DEPT
VALUES (10, N'경영지원', N'서울'),
       (20, N'개발', N'판교'),
       (30, N'영업', N'부산'),
       (40, N'디자인', N'서울');

INSERT  dbo.EMP
VALUES (1001, N'김민준', N'대표', NULL, '2015-03-02', 8500000, NULL, 10),
       (1002, N'이서연', N'팀장', 1001, '2018-07-16', 6200000, NULL, 20),
       (1003, N'박도윤', N'개발자', 1002, '2021-03-08', 4200000, NULL, 20),
       (1004, N'최지우', N'개발자', 1002, '2022-11-01', 3800000, 200000, 20),
       (1005, N'정하준', N'영업사원', 1006, '2023-02-13', 3100000, 650000, 30),
       (1006, N'강수아', N'팀장', 1001, '2019-06-03', 5600000, 450000, 30),
       (1007, N'조시우', N'회계', 1001, '2020-01-06', 3900000, NULL, 10),
       (1008, N'윤하은', N'개발자', 1002, '2023-09-04', 3500000, NULL, 20),
       (1009, N'장예준', N'영업사원', 1006, '2024-03-11', 3000000, 750000, 30),
       (1010, N'임서아', N'인사', 1001, '2022-04-18', 3700000, NULL, 10),
       (1011, N'한지호', N'개발자', 1002, '2024-07-01', 3500000, NULL, 20),
       (1012, N'오유진', N'영업사원', 1006, '2025-01-13', 2900000, 0, 30),
       (1013, N'서준', N'인턴', 1002, '2025-08-01', 2200000, NULL, 20),
       (1014, N'김하린', N'인턴', 1006, '2025-09-01', 2200000, NULL, NULL);

INSERT  dbo.SALGRADE
VALUES (1, 0, 2999999),
       (2, 3000000, 3999999),
       (3, 4000000, 4999999),
       (4, 5000000, 6999999),
       (5, 7000000, 99999999);

INSERT  dbo.BONUS
VALUES (N'정하준', N'영업사원', 3100000, 650000),
       (N'장예준', N'영업사원', 3000000, 750000);