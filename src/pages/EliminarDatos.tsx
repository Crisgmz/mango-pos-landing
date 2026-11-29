import { Link } from "react-router-dom";
import LegalPageLayout from "@/components/LegalPageLayout";
import { legalMeta } from "@/content/legal";

const sections = [
  { id: "aplica", label: "1. A qué aplica" },
  { id: "pasos", label: "2. Cómo pedirlo" },
  { id: "se-elimina", label: "3. Qué se elimina" },
  { id: "se-conserva", label: "4. Qué se conserva y por cuánto" },
  { id: "parcial", label: "5. Borrar solo algunos datos" },
  { id: "contacto", label: "6. Contacto" },
];

const linkClass = "font-medium text-foreground underline underline-offset-4";

const EliminarDatos = () => {
  return (
    <LegalPageLayout
      badge="Eliminación de datos"
      description="Cómo pedir que MangoPOS elimine tu cuenta y tus datos, qué se borra, qué se conserva por ley y por cuánto tiempo."
      effectiveDate={legalMeta.dataDeletionEffectiveDate}
      sectionLinks={sections}
      title="Eliminar tu cuenta y tus datos de MangoPOS"
      updatedAt={legalMeta.dataDeletionUpdatedAt}
    >
      <section id="aplica">
        <h2>1. A qué aplica</h2>
        <p>
          Esta página aplica a la app <strong>MangoPOS Pro Dashboard</strong> (Android y iPhone), publicada por{" "}
          <strong>MangoPOS</strong> ({legalMeta.companyName}), y a la misma cuenta cuando se usa en la caja de MangoPOS y en
          el panel web.
        </p>
        <p>
          Las cuentas de MangoPOS se crean cuando un negocio se registra en el panel, o cuando el dueño del negocio le da
          acceso a una persona de su equipo. Puedes pedir que se elimine solo tu usuario o, si eres el dueño, el negocio
          completo.
        </p>
      </section>

      <section id="pasos">
        <h2>2. Cómo pedir la eliminación</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5">
          <li>
            Escribe a <a className={linkClass} href={`mailto:${legalMeta.legalEmail}?subject=Eliminar%20mis%20datos`}>{legalMeta.legalEmail}</a>{" "}
            desde el mismo correo con el que entras a MangoPOS, con el asunto <strong>"Eliminar mis datos"</strong>.
          </li>
          <li>
            Dinos qué quieres eliminar: <strong>solo tu usuario</strong>, o <strong>todo el negocio</strong> (esto último
            solo lo puede pedir el dueño).
          </li>
          <li>Incluye el nombre del negocio y su RNC o tu cédula, para ubicar la cuenta.</li>
          <li>
            Te respondemos a ese correo para confirmar que eres el titular de la cuenta. Después de confirmarlo,
            eliminamos los datos en un plazo máximo de 30 días y te avisamos cuando esté hecho.
          </li>
        </ol>
        <p>
          Si una persona de tu equipo ya no trabaja contigo, como dueño también puedes quitarle el acceso desde el panel
          de MangoPOS.
        </p>
      </section>

      <section id="se-elimina">
        <h2>3. Qué se elimina</h2>
        <h3>Si eliminas tu usuario</h3>
        <ul className="list-disc">
          <li>Tu correo y tu identificador de usuario, con tu acceso y tus sesiones abiertas.</li>
          <li>Los identificadores de tus teléfonos que usamos para enviarte notificaciones.</li>
        </ul>
        <h3>Si el dueño elimina el negocio completo</h3>
        <ul className="list-disc">
          <li>Todo lo anterior, para todos los usuarios del negocio.</li>
          <li>Productos, fotos de productos, inventario, clientes, empleados, cajas y configuración.</li>
          <li>Las ventas y reportes que no sean comprobantes fiscales (ver la sección siguiente).</li>
        </ul>
      </section>

      <section id="se-conserva">
        <h2>4. Qué se conserva y por cuánto tiempo</h2>
        <ul className="list-disc">
          <li>
            <strong>Comprobantes fiscales y registros contables</strong> (e-CF, NCF y las ventas facturadas con ellos): se
            conservan durante 10 años, porque la ley tributaria dominicana obliga a guardarlos. Al cumplirse ese plazo se
            eliminan.
          </li>
          <li>
            <strong>Copias de seguridad</strong> cifradas de la base de datos: se reemplazan solas y los datos eliminados
            desaparecen de ellas en un máximo de 7 días.
          </li>
          <li>
            <strong>Reportes de fallos</strong> de la app (Firebase Crashlytics): se borran solos a los 90 días.
          </li>
        </ul>
      </section>

      <section id="parcial">
        <h2>5. Borrar solo algunos datos</h2>
        <p>
          Si quieres que borremos datos puntuales sin cerrar la cuenta (por ejemplo, las fotos de productos o los datos
          de una persona), escríbenos al mismo correo indicando cuáles. Seguimos los mismos pasos y plazos de arriba.
        </p>
        <p>
          Para saber qué datos tratamos y para qué, lee nuestra{" "}
          <Link className={linkClass} to="/privacidad">
            Política de Privacidad
          </Link>
          .
        </p>
      </section>

      <section id="contacto">
        <h2>6. Contacto</h2>
        <p>
          <strong>MangoPOS</strong>
          <br />
          Correo: {legalMeta.legalEmail}
          <br />
          Teléfono: {legalMeta.phone}
          <br />
          Dirección: {legalMeta.address}
        </p>
      </section>
    </LegalPageLayout>
  );
};

export default EliminarDatos;
