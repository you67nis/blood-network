// خدمة إشعارات شبكة الدم — تنبيهات الطلبات الجديدة
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });

// جاهزة لاستقبال دفع من السيرفر متى ما يُضاف لاحقاً (حالياً الإشعارات تنشأ من الصفحة نفسها)
self.addEventListener('push', function(event){
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch(e) {}
  var title = data.title || 'شبكة الدم';
  var body  = data.body  || 'طلب جديد في شبكة الدم';
  event.waitUntil(self.registration.showNotification(title, { body: body, tag: 'bn-push' }));
});

// ضغطة الإشعار ترجّع المستخدم لصفحة شبكة الدم
self.addEventListener('notificationclick', function(event){
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list){
      if (list.length) { return list[0].focus(); }
      return clients.openWindow('./');
    })
  );
});
