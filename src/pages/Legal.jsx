import { useEffect } from "react";
import { email, phoneDisplay } from "../data";

export default function Legal() {
  useEffect(() => {
    document.title = "Поверителност — X HOME";
  }, []);

  return (
    <header className="page-hero legal">
      <div className="wrap legal-copy">
        <p className="eyebrow">Общи условия и поверителност</p>
        <h1>Как ползваме това, което ни изпратите.</h1>
        <p>
          Сайтът представя услугите на X HOME – вътрешни ремонти в Пловдив, Пазарджик и региона.
          Запитване през формата отваря имейл до {email}. Не пазим отделна база с данните от формата
          на този сайт.
        </p>
        <p>
          Името, телефонът и описанието на обекта ни трябват само за да отговорим, да уговорим оглед
          и да подготвим оферта. Не ги продаваме и не ги даваме за реклама на трети страни.
        </p>
        <p>
          За въпрос относно данните ви пишете на {email} или се обадете на {phoneDisplay}.
        </p>
      </div>
    </header>
  );
}
