import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';

@Injectable()
export class DatabaseAnalyzerService {
  
  constructor(
    private dataSource: DataSource,
    private configService: ConfigService,
  ) {}

  
  async getSchemaDescription(): Promise<string> {
    const tablesInfo = await this.dataSource.query(`
      SELECT table_name, column_name, data_type 
      FROM information_schema.columns 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    let schemaText = "Here is the database schema:\n";
    tablesInfo.forEach((row: any) => {
      schemaText += `Table: ${row.table_name}, Column: ${row.column_name} (${row.data_type})\n`;
    });

    return schemaText;
  }

  
  async askDatabase(userQuestion: string): Promise<any> {
    
    const schema = await this.getSchemaDescription();

    
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    
    const model = new ChatOpenAI({
      modelName: 'gpt-4o-mini',
      temperature: 0,
      apiKey:this.configService.get<string>('OPENAI_API_KEY')
    });

    
    const sqlPrompt = PromptTemplate.fromTemplate(`
      You are a PostgreSQL expert. Given the following database schema, write a valid SQL query that answers the user's question.
      CRITICAL: Use the exact column names as provided in the schema. Do not try to correct typos like 'producname'.
      Return ONLY the raw SQL query. Do not include markdown code blocks like \`\`\`sql or any extra explanations.

      {schema}

      Question: {question}
      SQL Query:
    `);

  
    const chain = sqlPrompt.pipe(model).pipe(new StringOutputParser());

  
    const generatedSql = await chain.invoke({
      schema: schema,
      question: userQuestion,
    });

  
    console.log('🤖 Generated SQL:', generatedSql);

  
    const result = await this.dataSource.query(generatedSql);
    return result;
  }
}
