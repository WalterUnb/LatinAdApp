angular.module('latinAdApp')
.controller('LoginController',['AuthService', '$window', function(AuthService, $window){
    var data = this;
    data.username = '';
    data.password = '';
    data.error = '';

    data.auth = function() {
      data.error = '';
      AuthService.login(data.username, data.password)
        .then(function(response){
          var token = response.data.token;
          $window.localStorage.setItem('token', token);
          $window.location.href = 'http://localhost/latinAd/?#!/home';
          AuthService.isLogged = true;
        })
        .catch(function(error){
          data.error = error.data.message;
        });
    };

    data.clean = function () {
      data.username = '';
      data.password = '';
    }
}]);