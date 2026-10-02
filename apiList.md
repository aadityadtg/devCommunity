#devcommunity Apis


### authrouter
-POST/ signup 
-POST/ login
-POST/ logout


profilerouter
-GET /profile/views
-PATCH/profile/edit
-PATCH/profile/password //forgot password


connectionRequestRouter
-POST/request/send/interested/:userId
-POST/request/send/ignored/:userId
-POST/request/review/accepted/:requestId
-POST/request/review/rejected/:requestId

userRouter
-GET/user/connections
-GET/user/requests/
-GET/user/feed-gets you the profiles of other user on plateform

Status:ignore,interested,accepted,rejected