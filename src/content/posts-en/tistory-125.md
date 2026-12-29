---
title: "Understanding Dependency Injection in Spring"
description: "Dependency Injection means dependency injection, which here is referred to as dependency means dependency between objects."
pubDate: "2022-11-18T01:21:13+09:00"
category: "B.E/Spring"
tistoryId: 125
---

<h3><b>DI</b></h3>

<p>Dependency Injection means dependency injection, which means dependency injection. Let’s see the examples below.</p>

```java
public class MemberService{
  // MemberDao 객체 생성
  private MemberDao memberDao = new MemberDao();
  
  // Member 저장 메서드
  public void save(RequestDto req){
    // 같은 Email의 Member가 있는 지 조회
    Member member = memberDao.selectByEmail(req.getEamil());
    
    // Email을 가진 Member가 있으면 예외 처리
    if(member != null){
      throw new DuplicateMemberException("DUP EMAIL");
    }
   
    Member newMember = new Member(req.getEmail(), req.getPassword());
    memberDao.save(newMember);
  }
}
```

<p>If you see the above example, first MemberService generates MemberDao’s object memberDao and has a save method to save Member, the method receives the user’s data Email and Password as parameters.</p>

<p>First, follow the search and exception processing for e-mail duplication prevention, and if there is no duplication, use the generator to create newMember objects and then save the code using memberDao’s method save().</p>

<p>Here, the view section shows that MemberService class uses the method of MemberDao class for data processing. When we see our code, as mentioned above, after writing the anti-replication code, we run MemberDao’s selectByEmail() and use save().</p>

<p>This means that one class is dependent when running the method of another class, and the above example may be that MemberService class is dependent on MemberDao class.</p>

<p>If there is an object dependent, it is necessary to find that object; the easiest way is to create the object dependent directly, and in the example above, MemberService class created the object of MemberDao directly and assigned it to the field.</p>

<p>It’s easy to create directly dependent objects within the class, but it can cause problems from the point of view of maintenance, and the way to solve this is DI and service locators.</p>

<p>DI does not directly generate dependent objects, but to receive and use dependent objects, let’s see the example below.</p>

```java
public class MemberService{
  private MemberDao memberDao;
  
  public class MemberService(MemberDao memberDao){
    this.memberDao = memberDao
  }
  
  // Member 저장 메서드
  public void save(RequestDto req){
    // 같은 Email의 Member가 있는 지 조회
    Member member = memberDao.selectByEmail(req.getEamil());
    
    // Email을 가진 Member가 있으면 예외 처리
    if(member != null){
      throw new DuplicateMemberException("DUP EMAIL");
    }
   
    Member newMember = new Member(req.getEmail(), req.getPassword());
    memberDao.save(newMember);
  }
}
```

<p>Unlike the code that created a direct-dependent object, it is injected through the generator to receive the direct-dependent object without directly generating the dependent object, which is injected through the generator to MemberDao object on which MemberService relies. It is to follow the DI pattern to be delivered through the generator without directly seeking the dependent object.</p>

<h3><b>Di, the flexibility of object change.</b></h3>

<p>The way to create a dependent object directly must use the new keyword in the field or generator to create an object. So if you need to inject the MemberDao class not that you used in the existing, but MemberDaoSql class, there is a disadvantage that needs to change all the codes.</p>

<p>However, if you implement a dependent object to be injected through the generator, it is easy to change it only with the code that generates the object of memberDaoSql even if you are using the MemberDaoSql class.</p>
