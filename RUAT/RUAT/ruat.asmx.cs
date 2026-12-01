using System;
using System.Collections.Generic;
using System.EnterpriseServices;
using System.Linq;
using System.Web;
using System.Web.Services;
using System.Web.Services.Protocols;

namespace RUAT
{
    /// <summary>
    /// Descripción breve de ruat
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // Para permitir que se llame a este servicio web desde un script, usando ASP.NET AJAX, quite la marca de comentario de la línea siguiente. 
    // [System.Web.Script.Services.ScriptService]
    public class ruat : System.Web.Services.WebService
    {


        [WebMethod]

        public bool verificaPlaca(String placa)

        {

            return dato.Exists(d => d.Placa == placa);

        }



        [WebMethod]

        public string[] Vehiculo(String placa)
        {
            if (string.IsNullOrEmpty(placa))
            {
                throw new SoapException("placa requerida",SoapException.ClientFaultCode);
            }
            return new string[] { "placa 1", "placa 2", "placa 3" };
        }


    }
}
