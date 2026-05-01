angular.module('latinAdApp')
.component('navbar', {
  templateUrl: 'views/navbar.html',
  controller: function($window, $location, $scope, AuthService) {
    var data = this;
    data.isLogged = !!$window.localStorage.getItem('token');
    $scope.auth = AuthService;
    if(AuthService.login.name==""){
        $scope.auth.isLogged = data.isLogged;
    }
    data.logout = function(){
        $window.localStorage.removeItem('token');
        $location.path('/login');
        $window.location.reload();
    }
  },
  controllerAs: 'navbar'
});