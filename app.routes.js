angular.module('latinAdApp')
.config(['$routeProvider', function($routeProvider) {
  $routeProvider
    .when('/login', {
      templateUrl: 'views/login.html',
      controller: 'LoginController',
      controllerAs: 'login'
    })
    .when('/home', {
      templateUrl: 'views/home.html',
      controller: 'HomeController',
      controllerAs: 'home'
    })
    .when('/create-content', {
      templateUrl: 'views/create-content.html',
      controller: 'CreateContentController',
      controllerAs: 'create-content'
    })
    .otherwise({ redirectTo: '/login' });
}]);