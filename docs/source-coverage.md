# PDF 전체 학습 대응표

원본 90쪽 전체를 보존했습니다. 개념 31개(저장 프로시저 강의 포함), 기출 36개, 별도 확장 실습 11개입니다.

원본 1–50쪽의 개념과 51–90쪽에 실제 수록된 모든 문항을 수록했습니다. 51쪽 이후에는 문제·정답 쌍이 반복됩니다. 원본의 번호 중복은 25-ties, 31-column, 31-join, 32-left/right로 구분하고, 원본에 없는 번호의 문항은 만들지 않았습니다.

번호 17–21, 35–37은 원본에 없습니다. 번호 없는 부산지점 응용 문제는 10으로 식별합니다.

| 원본 페이지 | 구분 | 학습 주제 | 실습 DB | 비고 |
| --- | --- | --- | --- | --- |
| 1–7 | 개념 | 데이터베이스, 테이블, 행과 열 | campus |  |
| 3–4 | 개념 | CREATE · 새로운 구조 만들기 | campus |  |
| 8–15 | 개념 | ALTER · 열 추가, 변경, 삭제 | campus |  |
| 16–19 | 개념 | LEN · 열 길이를 바꾸기 전 확인하기 | store |  |
| 20–24 | 개념 | CHAR, VARCHAR, NCHAR, NVARCHAR | store |  |
| 25–29 | 개념 | INSERT · 새로운 행 추가하기 | store |  |
| 30–30 | 개념 | UPDATE · 원하는 데이터 수정하기 | store |  |
| 31–32 | 개념 | DELETE와 DROP의 차이 | store |  |
| 32–34 | 개념 | BEGIN TRAN, COMMIT, ROLLBACK | store |  |
| 35–35 | 개념 | WHERE, LIKE, DISTINCT, ORDER BY | store |  |
| 36–36 | 개념 | GROUP BY, COUNT, HAVING | store |  |
| 37–37 | 개념 | 문자열 자르기와 CAST | campus |  |
| 37–37 | 개념 | INNER JOIN과 OUTER JOIN | store |  |
| 38–40 | 개념 | 서브쿼리와 상관 서브쿼리 | store |  |
| 39–42 | 개념 | 기본 키와 외래 키, CASCADE | campus |  |
| 40–41 | 개념 | SELECT INTO와 INSERT SELECT | campus |  |
| 43–43 | 개념 | 중복 이름과 IN / NOT IN | campus |  |
| 44–44 | 개념 | GETDATE, DATEADD, DATEDIFF | campus |  |
| 45–45 | 개념 | 서로 없는 행을 NOT EXISTS로 찾기 | campus |  |
| 46–46 | 개념 | TOP과 TOP WITH TIES | campus |  |
| 47–47 | 개념 | 별칭과 SQL의 논리 처리 순서 | campus |  |
| 48–49 | 개념 | 조건식과 인덱스를 고려한 작성 | campus |  |
| 50–50 | 개념 | GRANT, REVOKE, DENY와 실행 권한 | company |  |
| 51–52 | 기출 1 | 영어 70점 초과 학생 조회 | campus |  |
| 53–54 | 기출 2 | 수학 점수와 영어 점수로 다중 정렬 | campus |  |
| 55–56 | 기출 3 | BETWEEN으로 점수 범위 조회 | campus |  |
| 57–58 | 기출 4 | 주소에 광안이 포함된 사람 | campus |  |
| 59–60 | 기출 5 | 김으로 시작하는 이름 | campus | 원본 정정 |
| 59–60 | 기출 6 | 영어 평균과 NULL | campus | 원본 정정 |
| 61–62 | 기출 7 | 부서별 인원수 집계 | campus |  |
| 63–64 | 기출 8 | 시험 응시자 동명이인 찾기 | campus |  |
| 63–64 | 기출 9 | 원서 접수자 동명이인 찾기 | campus |  |
| 65–66 | 기출 10 | 부산지점의 50명 초과 그룹 | campus |  |
| 67–68 | 기출 11 | 이름의 첫 글자 추출 | campus |  |
| 67–68 | 기출 12 | 코드 앞 두 자리별 인원수 | campus |  |
| 69–70 | 기출 13 | 코드 뒤 두 자리별 인원수 | campus | 원본 정정 |
| 69–70 | 기출 14 | 정수를 문자로 변환해서 자르기 | campus |  |
| 69–70 | 기출 15 | 성이 한 글자이고 이름이 외자인 사람 | campus |  |
| 71–72 | 기출 16 | 우편번호가 NULL인 지원자 | campus |  |
| 73–74 | 기출 22 | 원서 없이 시험을 본 사람 | campus |  |
| 73–74 | 기출 23 | 원서만 내고 시험을 보지 않은 사람 | campus |  |
| 73–74 | 기출 24 | 영어 평균보다 높은 학생 | campus |  |
| 73–74 | 기출 25 | 영어 상위 10행 | campus |  |
| 75–76 | 기출 25-ties | 영어 상위 10행과 동점자 | campus |  |
| 75–76 | 기출 26 | 응시자 동명이인 전체 행 삭제 | campus |  |
| 75–76 | 기출 27 | 지원자 동명이인 전체 행 삭제 | campus | 원본 정정 |
| 77–78 | 기출 28 | 원서가 없는 응시자 삭제 | campus |  |
| 77–78 | 기출 29 | 시험을 보지 않은 지원자 삭제 | campus | 원본 정정 |
| 79–80 | 기출 30 | 원서 정보로 시험 테이블 업데이트 | campus |  |
| 81–82 | 기출 31-column | 수험번호 열 추가와 값 채우기 | campus |  |
| 83–84 | 기출 31-join | 수험번호로 INNER JOIN | campus |  |
| 83–84 | 기출 32-left | 응시자를 기준으로 LEFT JOIN | campus |  |
| 83–84 | 기출 32-right | 지원자를 기준으로 RIGHT JOIN | campus | 원본 정정 |
| 85–86 | 기출 33 | PK가 있는 test 테이블 만들기 | campus |  |
| 85–86 | 기출 34 | 열을 명시하거나 생략해서 INSERT | campus |  |
| 87–88 | 기출 38 | NOT NULL과 PRIMARY KEY 추가 | campus |  |
| 87–88 | 기출 39 | 외래 키와 CASCADE 설정 | campus |  |
| 89–90 | 기출 40 | 현재에서 날짜 더하기 | campus |  |
| 89–90 | 기출 41 | 2040년 10월 10일까지의 간격 | campus |  |

원문은 public/materials/sql-reference.pdf, 전체 텍스트는 public/materials/pages.json에서 확인할 수 있습니다. 각 학습 콘텐츠의 설명·정답·주의사항은 shared/content에 있습니다.
