import pymysql
def sqlConnection(table):
 
    try:
        connection=pymysql.connect(
            host='localhost',
            user='root',
            password='Selvi#23',
            db='ashaworker'
        )
       
        tablename=table
   
        query=f'select * from {tablename}'
        cursor=connection.cursor()
        cursor.execute(query)
        data=cursor.fetchall()
        connection.close()
        print("sql")
        return data
        
    except pymysql.MySQLError as e:
        print("DataBase error",e)
