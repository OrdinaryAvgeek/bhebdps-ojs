function Muppet(age, hobby) {
  this.age = age;
  this.hobby = hobby;

  this.answerNanny = function(){
    return 'Everything\'s cool!';
  };
}

function SwedishChef(age, hobby, mood) {
  Muppet.call(this, age, hobby);
  this.mood = mood;

  this.cook = function() {
    return 'Mmmm soup!';
  };
}

SwedishChef.prototype = new Muppet();

describe('About inheritance (about_inheritance.js)', function() {
  beforeEach(function(){
    this.muppet = new Muppet(2, 'coding');
    this.swedishChef = new SwedishChef(2, 'cooking', 'chillin');
  });

  it('should be able to call a method on the derived object', function() {
    expect('Mmmm soup!').toEqual(this.swedishChef.cook());
  });

  it('should be able to call a method on the base object', function() {
    expect('Everything\'s cool!').toEqual(this.swedishChef.answerNanny());
  });

  it('should set constructor parameters on the base object', function() {
    expect(2).toEqual(this.swedishChef.age);
    expect('cooking').toEqual(this.swedishChef.hobby);
  });

  it('should set constructor parameters on the derived object', function() {
    expect('chillin').toEqual(this.swedishChef.mood);
  });
});

describe('About Crockford\'s inheritance improvement', function() {
  beforeEach(function(){
    this.gonzo = new Gonzo(3, 'daredevil performer', 'eat a tire');
    // https://learn.javascript.ru/prototypes
    Object.prototype.beget = function () {
      function F() {}
      F.prototype = this;
      return new F();
    };

    function Gonzo(age, hobby, trick) {
      Muppet.call(this, age, hobby);
      this.trick = trick;

      this.doTrick = function() {
        return this.trick;
      };
    }

    // Больше не нужно вызывать конструктор Muppet (базовый тип)
    Gonzo.prototype = Muppet.prototype.beget();
  });

  it('should be able to call a method on the derived object', function() {
    expect('eat a tire').toEqual(this.gonzo.doTrick());
  });

  it('should be able to call a method on the base object', function() {
    expect('Everything\'s cool!').toEqual(this.gonzo.answerNanny());
  });

  it('should set constructor parameters on the base object', function() {
    expect(3).toEqual(this.gonzo.age);
    expect('daredevil performer').toEqual(this.gonzo.hobby);
  });

  it('should set constructor parameters on the derived object', function() {
    expect('eat a tire').toEqual(this.gonzo.trick);
  });
});