# Bằng chứng commit của Ngọc trong bản clone repo nhóm TravelAI

Đối chiếu ngày 23/11/2026. Repo: https://github.com/AtelierMizumi/TravelAI. Bản clone được kiểm: `/home/ngoc49/WorkSpace/travelai-team-work`.

## Kết quả và phạm vi

- `git log --all` trong bản clone này có **19 commit mang tên tác giả Ngọc**, gồm **17 commit không phải merge và 2 merge commit**.
- Đây là các commit reachable từ refs local/tracking hiện có trong clone. Không phải số commit trên main, không phải 19 task/chức năng độc lập, không bảo đảm là tổng mọi nhánh hiện tại trên server.
- API main hiện tại được kiểm riêng trong lượt trước: **7 commit của Ngọc**, tại HEAD `4b1ae47486a8b6a5df0d31a16553a459cef99a40`. Tracking refs của clone này cũ hơn main hiện tại. Không cộng 19+7.
- Hai cặp profile có cùng stable patch-id: `023a66f`/`2052e48` và `0faf456`/`7c2a606`. Chúng là bốn Git commit object nhưng chỉ hai nội dung thay đổi tương ứng; không đếm thành bốn phần việc độc lập.

## Lệnh demo trực tiếp cho giảng viên

```bash
cd /home/ngoc49/WorkSpace/travelai-team-work

git remote get-url origin

git log --all --author='Le Van Ngoc\|Lê Văn Ngọc\|ngoctapcodee' --format='%h | %an | %s'

git rev-list --all --count --author='Le Van Ngoc\|Lê Văn Ngọc\|ngoctapcodee'

git rev-list --all --no-merges --count --author='Le Van Ngoc\|Lê Văn Ngọc\|ngoctapcodee'
```

Hai lệnh đếm cuối lần lượt trả **19** và **17** trên trạng thái clone đã kiểm. Không cần sửa lịch sử hay tạo commit mới. Nếu refs thay đổi, số đếm có thể thay đổi; giữ rõ phạm vi.

## Danh sách đủ 19 commit

| STT | Commit | Loại | Tác giả | Nội dung |
|---|---|---|---|---|
| 1 | [f6bb337ff](https://github.com/AtelierMizumi/TravelAI/commit/f6bb337ff90dad62beeceebd4833676768fb48e0) | Không merge | Lê Văn Ngọc | fix(feed): address client review feedback (#15) |
| 2 | [a43436d5b](https://github.com/AtelierMizumi/TravelAI/commit/a43436d5bad28ab4f9f6aa3284cd0665d6294fb8) | Không merge | Lê Văn Ngọc | fix(admin): correct dashboard analytics and access (#17) |
| 3 | [26c4d2c68](https://github.com/AtelierMizumi/TravelAI/commit/26c4d2c68dab30d474d8067215cd4d3873cc0a2d) | Không merge | Lê Văn Ngọc | fix(admin): guard routes and correct analytics (#22) |
| 4 | [35bfe6273](https://github.com/AtelierMizumi/TravelAI/commit/35bfe62736b249b7e82127a39a63f6a1c9fefec5) | Không merge | Le Van Ngoc | fix(admin): synchronize moderation queue with social feed and guard admin routes (#22) |
| 5 | [b1f540115](https://github.com/AtelierMizumi/TravelAI/commit/b1f54011507378efb775903e5b2279d1caa050ff) | Merge | Le Van Ngoc | Merge branch 'feat/wbs-1.7.1-admin-analytics-dashboard' into feat/wbs-1.7.6-content-moderation-system-config |
| 6 | [6a5ca9626](https://github.com/AtelierMizumi/TravelAI/commit/6a5ca9626139d0fb5753527e8f6f05abf4608000) | Merge | Le Van Ngoc | Merge branch 'feat/wbs-1.6.2-social-travel-feed' into feat/wbs-1.7.6-content-moderation-system-config |
| 7 | [8423a2c33](https://github.com/AtelierMizumi/TravelAI/commit/8423a2c334fb3df9f90544e25760c35d04741a3a) | Không merge | Le Van Ngoc | fix(admin): preserve zero KPI values, aggregate dynamic charts and add ROLE_ADMIN guard (#17) |
| 8 | [79603a856](https://github.com/AtelierMizumi/TravelAI/commit/79603a856c2fb99a32b93cf6606f3ab4ebabd4d6) | Không merge | Le Van Ngoc | fix(client): isolate user likes, dynamically derive post ownership and add moderation status (#15) |
| 9 | [666849996](https://github.com/AtelierMizumi/TravelAI/commit/6668499963e6ae17833717844716a2bf7fbfd348) | Không merge | Le Van Ngoc | feat(admin): implement content moderation and system configuration (#22) |
| 10 | [c70ac5d5b](https://github.com/AtelierMizumi/TravelAI/commit/c70ac5d5b7ea86ec43b4856f710fe2f37767cff4) | Không merge | Le Van Ngoc | feat(admin): implement admin analytics dashboard and metrics (#17) |
| 11 | [9896fc385](https://github.com/AtelierMizumi/TravelAI/commit/9896fc385471debe0d4500019822c67bf8e5f02b) | Không merge | Le Van Ngoc | feat(client): implement social travel feed with like and comment (#15) |
| 12 | [8036474ae](https://github.com/AtelierMizumi/TravelAI/commit/8036474ae2d48164eba58f2b08bc2306ea8933c8) | Không merge | Le Van Ngoc | feat(client): implement my bookings portal and cancel flow (#13) |
| 13 | [93eb34366](https://github.com/AtelierMizumi/TravelAI/commit/93eb343664f7dd89f8b4f9896154d353e81f573b) | Không merge | Le Van Ngoc | feat(ai): implement landmark recognition results view and smart recommendations (#8) |
| 14 | [da35dfbd4](https://github.com/AtelierMizumi/TravelAI/commit/da35dfbd47c453e77ff62ee0ab8a201c959df128) | Không merge | Lê Văn Ngọc | refactor(places): address tech lead review on windowed pagination and spa routing (#9) |
| 15 | [bd3172514](https://github.com/AtelierMizumi/TravelAI/commit/bd3172514437851a7852429b4b25b44971dc2cbc) | Không merge | Le Van Ngoc | feat(places): implement location discovery catalog, filters and detail view (#9) |
| 16 | [7c2a6060a](https://github.com/AtelierMizumi/TravelAI/commit/7c2a6060ab3b6f8670af0dbd435a525f9d799dc1) | Không merge | Lê Văn Ngọc | refactor(profile): address code review feedback on api routing, accessibility and error handling (#5) |
| 17 | [2052e48ad](https://github.com/AtelierMizumi/TravelAI/commit/2052e48ad9af5f78f9a3bbe3f602d54da7a9d817) | Không merge | Le Van Ngoc | feat(profile): implement user profile view, security settings and client architecture (#5) |
| 18 | [0faf4562c](https://github.com/AtelierMizumi/TravelAI/commit/0faf4562ca6ab5c872cb077c5592a7aa3ff3e9c0) | Không merge | Lê Văn Ngọc | refactor(profile): address code review feedback on api routing, accessibility and error handling (#5) |
| 19 | [023a66f7a](https://github.com/AtelierMizumi/TravelAI/commit/023a66f7abfdce75b13e8c4c68a5c678d697ef35) | Không merge | Le Van Ngoc | feat(profile): implement user profile view, security settings and client architecture (#5) |

Link commit dùng để mở đối chiếu; audit này xác nhận object trong clone, chưa xác minh từng URL còn hiển thị công khai trên GitHub.

## Cách trình bày trung thực

“Trong bản clone repo nhóm em đang lưu, trên tất cả nhánh có 19 commit mang tên tác giả của em: 17 commit thường và 2 commit merge. Một số commit không vào main vì PR v1 được thay bằng v2. Hai cặp profile có cùng nội dung khác hash nên em không coi số commit là số phần việc độc lập. Em chứng minh đóng góp bằng WBS, PR, CR và code/test tương ứng.”

PR #45/#52/#53 được API kiểm lại: closed nhưng merged_at=null. Phần v2 nhập vào repo nhóm bằng commit `018dcd6` đứng tên người tích hợp; commit đó có 210 file thay đổi và 28.838 dòng thêm. Quy mô diff không phải phép đo effort hay căn cứ gán tác giả mọi dòng.
