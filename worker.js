// 当收到消息时
addEventListener('fetch', event => {
  const msg = event.request.text(); // 拿到输入的文字
  
  // 1. 存到「信息」文件夹
  saveToInfoFolder(msg);
  
  // 2. 传给朋友的界面
  sendToFriend(msg);
  
  // 告诉用户发送成功
  event.respondWith(new Response("发送成功啦！"));
});

// 模拟存到「信息」文件夹
function saveToInfoFolder(text) {
  // 就像把便签纸放进「信息」小本子里
  console.log("存好了：" + text);
}

// 模拟传给朋友
function sendToFriend(text) {
  // 就像把纸条从你的盒子传到朋友的盒子
  console.log("传给朋友：" + text);
}